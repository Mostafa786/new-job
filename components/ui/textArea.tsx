import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

export interface TextAreaProps extends React.ComponentProps<"textarea">{
    label?: string;
    error?: string;
}

const TextArea = React.forwardRef<HTMLTextAreaElement,TextAreaProps>(({ className, error ,label ,placeholder,...props },ref) => {
  return (<div className="flex flex-col w-full">
  {label && <label className="body-text text-gray-400">{label}</label>}
    <textarea
    placeholder={placeholder}
      className={cn(
        `min-h-30 resize-none rounded-lg p-2 bg-white/5 border-white/10 outline-none focus-visible:border-primary focus-visible:ring-1 placeholder:text-sm focus-visible:ring-primary`,
        className,
        error && "border-red-500 border"
      )}
      ref={ref}
      {...props}
    />
    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  )
})

export { TextArea}
