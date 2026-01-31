import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";

interface SpacerBlockProps extends BaseBlockProps {
  height?: number;
  backgroundColor?: string;
  showDivider?: boolean;
}

export const SpacerBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: SpacerBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const { height = 50, backgroundColor = "transparent", showDivider = false } = data;

  return (
    <div 
      className={cn(
        "w-full transition-all duration-300",
        showDivider && "border-b border-border"
      )}
      style={{ 
        height: `${height}px`,
        backgroundColor 
      }}
    >
      {mode === 'edit' && (
        <div className="w-full h-full flex items-center justify-center border border-dashed border-muted-foreground/20 text-xs text-muted-foreground bg-muted/5 z-20">
          Spacer {height}px
        </div>
      )}
    </div>
  );
};
