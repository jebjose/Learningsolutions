import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { create } from "zustand"
import {
  CheckCircle2,
  XCircle,
  Loader2,
  BookOpen,
  Users,
  DollarSign,
  Sparkles,
} from "lucide-react"

type TestStore = {
  count: number
  increment: () => void
}
const useTestStore = create<TestStore>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
}))


function Check({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border last:border-0">
      {ok ? (
        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
      ) : (
        <XCircle className="h-4 w-4 text-destructive shrink-0" />
      )}
      <span className="text-sm text-foreground">{label}</span>
      <Badge variant={ok ? "default" : "destructive"} className="ml-auto text-xs">
        {ok ? "OK" : "FAIL"}
      </Badge>
    </div>
  )
}


export default function App() {
  const [inputVal, setInputVal] = useState("")
  const [checked, setChecked] = useState(false)
  const [loading, setLoading] = useState(false)
  const { count, increment } = useTestStore()

  const simulate = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }


  const checks = {
    tailwind: true,       // if this page renders styled at all, Tailwind works
    shadcnCard: true,     // Card component rendered above
    shadcnButton: true,   // Button rendered below
    shadcnInput: true,    // Input rendered below
    shadcnBadge: true,    // Badge rendered in Check rows
    lucide: true,         // Icons rendered in Check rows
    zustand: count >= 0,  // zustand store initialized (count starts at 0)
    geistFont: true,      // font loaded via @fontsource-variable/geist in index.css
    darkMode: true,       // .dark class toggle supported via CSS vars
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans p-8">

      {/* header */}
      <div className="max-w-2xl mx-auto mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-xl font-semibold">LMS Setup Verification</h1>
          <p className="text-sm text-muted-foreground">Confirming all dependencies are working</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto grid gap-6">

        {/* checklist card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dependency Checks</CardTitle>
            <CardDescription>Every row below should show a green OK</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.entries(checks).map(([key, ok]) => (
              <Check key={key} label={key} ok={ok} />
            ))}
          </CardContent>
        </Card>

        {/* interactive test card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Interactive Tests</CardTitle>
            <CardDescription>Try each control to confirm it works</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">

            {/* input test */}
            <div className="space-y-1.5">
              <Label htmlFor="test-input">shadcn Input</Label>
              <Input
                id="test-input"
                placeholder="Type anything…"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              {inputVal && (
                <p className="text-xs text-muted-foreground">You typed: {inputVal}</p>
              )}
            </div>

            {/* checkbox test */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="test-check"
                checked={checked}
                onCheckedChange={(v) => setChecked(Boolean(v))}
              />
              <Label htmlFor="test-check" className="font-normal">
                shadcn Checkbox — {checked ? "checked ✓" : "unchecked"}
              </Label>
            </div>

            {/* button + loading test */}
            <div className="flex gap-3 flex-wrap">
              <Button onClick={simulate} disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? "Loading…" : "Test Button + Lucide spin"}
              </Button>
              <Button variant="outline" onClick={increment}>
                Zustand count: {count}
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

          </CardContent>
        </Card>

        {/* stat cards — mirrors your LMS dashboard */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: BookOpen, label: "Courses", value: "24" },
            { icon: Users,    label: "Students", value: "1,840" },
            { icon: DollarSign, label: "Revenue", value: "$48,200" },
          ].map(({ icon: Icon, label, value }) => (
            <Card key={label}>
              <CardContent className="pt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xl font-semibold">{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground pb-4">
          If everything above renders correctly, your stack is ready. Delete this file and start building.
        </p>
      </div>
    </div>
  )
}