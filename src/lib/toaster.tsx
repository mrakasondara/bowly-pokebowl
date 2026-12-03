import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const successStyle = {
  "--normal-bg": "#252525",
  "--normal-text": "#ffffff",
} as React.CSSProperties;

export class ToasterTrigger {
  static success({
    title,
    descriptionText,
  }: {
    title: string;
    descriptionText: string;
  }) {
    return toast.success(
      <div className="ml-4">
        <p className="text-[15px] font-semibold">{title}</p>
        <p className="text-[13px] text-white/70">{descriptionText}</p>
      </div>,
      {
        icon: <CheckCircle2 className="h-8 w-8 shrink-0 text-green-600 mr-1" />,
        style: successStyle,
      }
    );
  }
}
