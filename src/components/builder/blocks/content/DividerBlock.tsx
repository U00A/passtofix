import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";

interface DividerBlockProps extends BaseBlockProps {
  style?: 'solid' | 'dashed' | 'dotted' | 'double';
  thickness?: 'thin' | 'medium' | 'thick';
  color?: string;
  width?: 'full' | 'wide' | 'medium' | 'narrow';
  margin?: 'none' | 'small' | 'medium' | 'large';
  showIcon?: boolean;
}

export const DividerBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: DividerBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const { 
    style = 'solid', 
    thickness = 'thin', 
    color = 'hsl(var(--border))', 
    width = 'full', 
    margin = 'medium',
    showIcon = false 
  } = data;

  const thicknessMap = {
    thin: 'border-t',
    medium: 'border-t-2',
    thick: 'border-t-4',
  };

  const widthMap = {
    full: 'w-full',
    wide: 'w-3/4',
    medium: 'w-1/2',
    narrow: 'w-1/4',
  };

  const marginMap = {
    none: 'my-0',
    small: 'my-4',
    medium: 'my-8',
    large: 'my-16',
  };

  const styleMap = {
    solid: 'border-solid',
    dashed: 'border-dashed',
    dotted: 'border-dotted',
    double: 'border-double',
  };

  return (
    <div className={cn("flex items-center justify-center", marginMap[margin])}>
      <div 
        className={cn(
          thicknessMap[thickness],
          widthMap[width],
          styleMap[style],
          "relative"
        )}
        style={{ borderColor: color }}
      >
        {showIcon && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-muted-foreground">
            <span className="text-xl">❖</span>
          </div>
        )}
      </div>
    </div>
  );
};
