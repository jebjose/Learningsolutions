import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadProgress } from "./UploadProgress";
import { useCourseStore, type Video } from "@/lib/course-store";
import { requestSignedUrl, uploadToS3, type UploadHandle } from "@/lib/upload-mock";
import { Upload, X, RotateCcw, CheckCircle2, AlertCircle, Film } from "lucide-react";
import { toast } from "sonner";

interface Props {
  video: Video;
}

export function VideoUploader({ video }: Props) {
  const setVideoUpload = useCourseStore((s) => s.setVideoUpload);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleRef = useRef<UploadHandle | null>(null);
  const [lastFile, setLastFile] = useState<File | null>(null);

  const startUpload = async (file: File) => {
    setLastFile(file);
    setVideoUpload(video.id, {
      uploadStatus: "uploading",
      uploadProgress: 0,
      videoName: file.name,
      errorMessage: undefined,
    });
    try {
      const { signedUrl, fileUrl } = await requestSignedUrl({
        filename: file.name,
        contentType: file.type,
        lectureId: video.id,
      });
      const handle = uploadToS3(file, signedUrl, (pct) =>
        setVideoUpload(video.id, { uploadProgress: pct }),
      );
      handleRef.current = handle;
      await handle.promise;
      setVideoUpload(video.id, {
        uploadStatus: "uploaded",
        uploadProgress: 100,
        videoUrl: fileUrl,
      });
      toast.success("Video uploaded");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Upload failed";
      setVideoUpload(video.id, {
        uploadStatus: msg.includes("cancel") ? "canceled" : "error",
        errorMessage: msg,
      });
    }
  };

  const onPick = (f?: File) => f && startUpload(f);
  const cancel = () => handleRef.current?.cancel();
  const retry = () => lastFile && startUpload(lastFile);

  const status = video.uploadStatus;

  return (
    <div className="rounded-md border bg-muted/30 p-3">
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => onPick(e.target.files?.[0])}
      />
      {status === "idle" && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed py-3 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <Upload className="h-4 w-4" />
          Click to upload video
        </button>
      )}
      {status === "uploading" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 truncate">
              <Film className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate">{video.videoName}</span>
            </span>
            <Button size="sm" variant="ghost" onClick={cancel}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <UploadProgress value={video.uploadProgress} />
        </div>
      )}
      {status === "uploaded" && (
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-2 truncate text-emerald-600">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="truncate text-foreground">{video.videoName}</span>
          </span>
          <Button size="sm" variant="ghost" onClick={() => inputRef.current?.click()}>
            Replace
          </Button>
        </div>
      )}
      {(status === "error" || status === "canceled") && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            {status === "canceled" ? "Upload canceled" : video.errorMessage ?? "Upload failed"}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={retry} disabled={!lastFile}>
              <RotateCcw className="mr-1 h-3.5 w-3.5" /> Retry
            </Button>
            <Button size="sm" variant="ghost" onClick={() => inputRef.current?.click()}>
              Choose different file
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}