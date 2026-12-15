/**
 * Generates thin sketch-styled Radix wrappers.
 * Run: node scripts/gen-radix.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dir = join(root, "src/components");
mkdirSync(dir, { recursive: true });

const contentClass =
  "sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in";
const itemClass =
  "sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50";
const triggerClass =
  "sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink";

/** @type {Array<{file:string, body:string}>} */
const files = [];

function wrap(name, importName, parts) {
  const body = `import { ${importName} as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

${parts}
`;
  files.push({ file: `${name}.tsx`, body });
}

// Accordion
wrap("accordion", "Accordion", `
export const Accordion = R.Root;
export const AccordionItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("sketch border-b-0", className)} {...props} />
);
AccordionItem.displayName = "AccordionItem";
export const AccordionTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, children, ...props }, ref) => (
    <R.Header className="flex">
      <R.Trigger ref={ref} className={cn("${triggerClass} w-full justify-between px-4 py-3", className)} {...props}>
        {children}
      </R.Trigger>
    </R.Header>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";
export const AccordionContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, ...props }, ref) => (
    <R.Content ref={ref} className={cn("font-body overflow-hidden px-4 pb-4 text-sm text-graphite", className)} {...props}>
      {children}
    </R.Content>
  )
);
AccordionContent.displayName = "AccordionContent";
`);

// AlertDialog
wrap("alert-dialog", "AlertDialog", `
export const AlertDialog = R.Root;
export const AlertDialogTrigger = R.Trigger;
export const AlertDialogPortal = R.Portal;
export const AlertDialogOverlay = forwardRef<ElementRef<typeof R.Overlay>, ComponentPropsWithoutRef<typeof R.Overlay>>(
  ({ className, ...props }, ref) => (
    <R.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-pen/40", className)} {...props} />
  )
);
AlertDialogOverlay.displayName = "AlertDialogOverlay";
export const AlertDialogContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <AlertDialogOverlay />
      <R.Content ref={ref} className={cn("${contentClass} fixed top-1/2 left-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 p-6", className)} {...props} />
    </R.Portal>
  )
);
AlertDialogContent.displayName = "AlertDialogContent";
export const AlertDialogTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-xl text-ink", className)} {...props} />
);
AlertDialogTitle.displayName = "AlertDialogTitle";
export const AlertDialogDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body mt-2 text-graphite", className)} {...props} />
);
AlertDialogDescription.displayName = "AlertDialogDescription";
export const AlertDialogAction = R.Action;
export const AlertDialogCancel = R.Cancel;
`);

wrap("aspect-ratio", "AspectRatio", `
export const AspectRatio = R.Root;
`);

wrap("avatar", "Avatar", `
export const Avatar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch relative flex h-10 w-10 shrink-0 overflow-hidden", className)} {...props} />
);
Avatar.displayName = "Avatar";
export const AvatarImage = forwardRef<ElementRef<typeof R.Image>, ComponentPropsWithoutRef<typeof R.Image>>(
  ({ className, ...props }, ref) => <R.Image ref={ref} className={cn("aspect-square h-full w-full object-cover", className)} {...props} />
);
AvatarImage.displayName = "AvatarImage";
export const AvatarFallback = forwardRef<ElementRef<typeof R.Fallback>, ComponentPropsWithoutRef<typeof R.Fallback>>(
  ({ className, ...props }, ref) => <R.Fallback ref={ref} className={cn("flex h-full w-full items-center justify-center bg-peach font-display text-sm text-ink", className)} {...props} />
);
AvatarFallback.displayName = "AvatarFallback";
`);

wrap("checkbox", "Checkbox", `
import { Check } from "lucide-react";
export const Checkbox = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => (
    <R.Root ref={ref} className={cn("sketch-btn sketch-focus flex h-5 w-5 items-center justify-center bg-card text-ink data-[state=checked]:bg-ink data-[state=checked]:text-paper", className)} {...props}>
      <R.Indicator className="flex items-center justify-center">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </R.Indicator>
    </R.Root>
  )
);
Checkbox.displayName = "Checkbox";
`);

wrap("collapsible", "Collapsible", `
export const Collapsible = R.Root;
export const CollapsibleTrigger = R.Trigger;
export const CollapsibleContent = R.Content;
`);

function menuFamily(file, importName) {
  wrap(file, importName, `
import { Check, ChevronRight, Circle } from "lucide-react";
export const ${importName} = R.Root;
export const ${importName}Trigger = R.Trigger;
export const ${importName}Group = R.Group;
export const ${importName}Portal = R.Portal;
export const ${importName}Sub = R.Sub;
export const ${importName}RadioGroup = R.RadioGroup;
export const ${importName}SubTrigger = forwardRef<ElementRef<typeof R.SubTrigger>, ComponentPropsWithoutRef<typeof R.SubTrigger> & { inset?: boolean }>(
  ({ className, inset, children, ...props }, ref) => (
    <R.SubTrigger ref={ref} className={cn("${itemClass}", inset && "pl-8", className)} {...props}>
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </R.SubTrigger>
  )
);
${importName}SubTrigger.displayName = "${importName}SubTrigger";
export const ${importName}SubContent = forwardRef<ElementRef<typeof R.SubContent>, ComponentPropsWithoutRef<typeof R.SubContent>>(
  ({ className, ...props }, ref) => <R.SubContent ref={ref} className={cn("${contentClass}", className)} {...props} />
);
${importName}SubContent.displayName = "${importName}SubContent";
export const ${importName}Content = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} className={cn("${contentClass}", className)} {...props} />
    </R.Portal>
  )
);
${importName}Content.displayName = "${importName}Content";
export const ${importName}Item = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item> & { inset?: boolean }>(
  ({ className, inset, ...props }, ref) => <R.Item ref={ref} className={cn("${itemClass}", inset && "pl-8", className)} {...props} />
);
${importName}Item.displayName = "${importName}Item";
export const ${importName}CheckboxItem = forwardRef<ElementRef<typeof R.CheckboxItem>, ComponentPropsWithoutRef<typeof R.CheckboxItem>>(
  ({ className, children, checked, ...props }, ref) => (
    <R.CheckboxItem ref={ref} checked={checked} className={cn("${itemClass} pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Check className="h-4 w-4" /></R.ItemIndicator>
      </span>
      {children}
    </R.CheckboxItem>
  )
);
${importName}CheckboxItem.displayName = "${importName}CheckboxItem";
export const ${importName}RadioItem = forwardRef<ElementRef<typeof R.RadioItem>, ComponentPropsWithoutRef<typeof R.RadioItem>>(
  ({ className, children, ...props }, ref) => (
    <R.RadioItem ref={ref} className={cn("${itemClass} pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Circle className="h-2 w-2 fill-current" /></R.ItemIndicator>
      </span>
      {children}
    </R.RadioItem>
  )
);
${importName}RadioItem.displayName = "${importName}RadioItem";
export const ${importName}Label = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label> & { inset?: boolean }>(
  ({ className, inset, ...props }, ref) => <R.Label ref={ref} className={cn("font-display px-3 py-2 text-sm text-ink", inset && "pl-8", className)} {...props} />
);
${importName}Label.displayName = "${importName}Label";
export const ${importName}Separator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
${importName}Separator.displayName = "${importName}Separator";
`);
}

menuFamily("context-menu", "ContextMenu");
menuFamily("dropdown-menu", "DropdownMenu");

wrap("dialog", "Dialog", `
export const Dialog = R.Root;
export const DialogTrigger = R.Trigger;
export const DialogPortal = R.Portal;
export const DialogClose = R.Close;
export const DialogOverlay = forwardRef<ElementRef<typeof R.Overlay>, ComponentPropsWithoutRef<typeof R.Overlay>>(
  ({ className, ...props }, ref) => <R.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-pen/40", className)} {...props} />
);
DialogOverlay.displayName = "DialogOverlay";
export const DialogContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, ...props }, ref) => (
    <R.Portal>
      <DialogOverlay />
      <R.Content ref={ref} className={cn("${contentClass} fixed top-1/2 left-1/2 z-50 w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 p-6", className)} {...props}>
        {children}
      </R.Content>
    </R.Portal>
  )
);
DialogContent.displayName = "DialogContent";
export const DialogTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-xl text-ink", className)} {...props} />
);
DialogTitle.displayName = "DialogTitle";
export const DialogDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body mt-2 text-sm text-graphite", className)} {...props} />
);
DialogDescription.displayName = "DialogDescription";
`);

wrap("form", "Form", `
export const Form = R.Root;
export const FormField = R.Field;
export const FormLabel = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label>>(
  ({ className, ...props }, ref) => <R.Label ref={ref} className={cn("font-body mb-1 block text-sm text-ink", className)} {...props} />
);
FormLabel.displayName = "FormLabel";
export const FormControl = R.Control;
export const FormMessage = forwardRef<ElementRef<typeof R.Message>, ComponentPropsWithoutRef<typeof R.Message>>(
  ({ className, ...props }, ref) => <R.Message ref={ref} className={cn("font-body mt-1 text-sm text-coral", className)} {...props} />
);
FormMessage.displayName = "FormMessage";
export const FormSubmit = R.Submit;
`);

wrap("hover-card", "HoverCard", `
export const HoverCard = R.Root;
export const HoverCardTrigger = R.Trigger;
export const HoverCardContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => <R.Content ref={ref} className={cn("${contentClass} w-64 p-4", className)} {...props} />
);
HoverCardContent.displayName = "HoverCardContent";
`);

wrap("label", "Label", `
export const Label = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("font-body text-sm font-medium text-ink", className)} {...props} />
);
Label.displayName = "Label";
`);

wrap("menubar", "Menubar", `
export const Menubar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch flex h-11 items-center gap-1 bg-card px-2", className)} {...props} />
);
Menubar.displayName = "Menubar";
export const MenubarMenu = R.Menu;
export const MenubarTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("${itemClass}", className)} {...props} />
);
MenubarTrigger.displayName = "MenubarTrigger";
export const MenubarContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} className={cn("${contentClass}", className)} {...props} />
    </R.Portal>
  )
);
MenubarContent.displayName = "MenubarContent";
export const MenubarItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("${itemClass}", className)} {...props} />
);
MenubarItem.displayName = "MenubarItem";
export const MenubarSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
MenubarSeparator.displayName = "MenubarSeparator";
`);

wrap("navigation-menu", "NavigationMenu", `
export const NavigationMenu = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, children, ...props }, ref) => (
    <R.Root ref={ref} className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)} {...props}>
      {children}
      <NavigationMenuViewport />
    </R.Root>
  )
);
NavigationMenu.displayName = "NavigationMenu";
export const NavigationMenuList = forwardRef<ElementRef<typeof R.List>, ComponentPropsWithoutRef<typeof R.List>>(
  ({ className, ...props }, ref) => <R.List ref={ref} className={cn("font-body flex list-none items-center gap-1", className)} {...props} />
);
NavigationMenuList.displayName = "NavigationMenuList";
export const NavigationMenuItem = R.Item;
export const NavigationMenuTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("${triggerClass}", className)} {...props} />
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";
export const NavigationMenuContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => <R.Content ref={ref} className={cn("${contentClass} absolute top-0 left-0 w-auto", className)} {...props} />
);
NavigationMenuContent.displayName = "NavigationMenuContent";
export const NavigationMenuLink = R.Link;
const NavigationMenuViewport = forwardRef<ElementRef<typeof R.Viewport>, ComponentPropsWithoutRef<typeof R.Viewport>>(
  ({ className, ...props }, ref) => (
    <div className="absolute top-full left-0 flex justify-center">
      <R.Viewport ref={ref} className={cn("relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden md:w-[var(--radix-navigation-menu-viewport-width)]", className)} {...props} />
    </div>
  )
);
NavigationMenuViewport.displayName = "NavigationMenuViewport";
`);

wrap("popover", "Popover", `
export const Popover = R.Root;
export const PopoverTrigger = R.Trigger;
export const PopoverAnchor = R.Anchor;
export const PopoverContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, align = "center", sideOffset = 6, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} align={align} sideOffset={sideOffset} className={cn("${contentClass} w-72 p-4", className)} {...props} />
    </R.Portal>
  )
);
PopoverContent.displayName = "PopoverContent";
`);

wrap("progress", "Progress", `
export const Progress = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, value, ...props }, ref) => (
    <R.Root ref={ref} value={value} className={cn("sketch relative h-3 w-full overflow-hidden bg-paper-deep", className)} {...props}>
      <R.Indicator className="h-full bg-coral transition-all" style={{ width: \`\${value ?? 0}%\` }} />
    </R.Root>
  )
);
Progress.displayName = "Progress";
`);

wrap("radio-group", "RadioGroup", `
import { Circle } from "lucide-react";
export const RadioGroup = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("grid gap-2", className)} {...props} />
);
RadioGroup.displayName = "RadioGroup";
export const RadioGroupItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => (
    <R.Item ref={ref} className={cn("sketch-btn sketch-focus aspect-square h-5 w-5 rounded-full bg-card text-ink", className)} {...props}>
      <R.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current" />
      </R.Indicator>
    </R.Item>
  )
);
RadioGroupItem.displayName = "RadioGroupItem";
`);

wrap("scroll-area", "ScrollArea", `
export const ScrollArea = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, children, ...props }, ref) => (
    <R.Root ref={ref} className={cn("relative overflow-hidden", className)} {...props}>
      <R.Viewport className="h-full w-full rounded-[inherit]">{children}</R.Viewport>
      <ScrollBar />
      <R.Corner />
    </R.Root>
  )
);
ScrollArea.displayName = "ScrollArea";
export const ScrollBar = forwardRef<ElementRef<typeof R.ScrollAreaScrollbar>, ComponentPropsWithoutRef<typeof R.ScrollAreaScrollbar>>(
  ({ className, orientation = "vertical", ...props }, ref) => (
    <R.ScrollAreaScrollbar ref={ref} orientation={orientation} className={cn("flex touch-none transition-colors select-none", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-px", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-px", className)} {...props}>
      <R.ScrollAreaThumb className="relative flex-1 rounded-full bg-paper-deep" />
    </R.ScrollAreaScrollbar>
  )
);
ScrollBar.displayName = "ScrollBar";
`);

wrap("select", "Select", `
import { Check, ChevronDown } from "lucide-react";
export const Select = R.Root;
export const SelectGroup = R.Group;
export const SelectValue = R.Value;
export const SelectTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, children, ...props }, ref) => (
    <R.Trigger ref={ref} className={cn("${triggerClass} sketch-input w-full justify-between bg-card px-4 py-3", className)} {...props}>
      {children}
      <R.Icon asChild><ChevronDown className="h-4 w-4 opacity-70" /></R.Icon>
    </R.Trigger>
  )
);
SelectTrigger.displayName = "SelectTrigger";
export const SelectContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, position = "popper", ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} position={position} className={cn("${contentClass} max-h-72 overflow-auto", className)} {...props}>
        <R.Viewport className="p-1">{children}</R.Viewport>
      </R.Content>
    </R.Portal>
  )
);
SelectContent.displayName = "SelectContent";
export const SelectLabel = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label>>(
  ({ className, ...props }, ref) => <R.Label ref={ref} className={cn("font-display px-3 py-2 text-sm", className)} {...props} />
);
SelectLabel.displayName = "SelectLabel";
export const SelectItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, children, ...props }, ref) => (
    <R.Item ref={ref} className={cn("${itemClass} pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Check className="h-4 w-4" /></R.ItemIndicator>
      </span>
      <R.ItemText>{children}</R.ItemText>
    </R.Item>
  )
);
SelectItem.displayName = "SelectItem";
export const SelectSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
SelectSeparator.displayName = "SelectSeparator";
`);

wrap("separator", "Separator", `
export const Separator = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
    <R.Root ref={ref} decorative={decorative} orientation={orientation} className={cn("shrink-0 bg-paper-deep", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className)} {...props} />
  )
);
Separator.displayName = "Separator";
`);

wrap("slider", "Slider", `
export const Slider = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => (
    <R.Root ref={ref} className={cn("relative flex w-full touch-none items-center select-none", className)} {...props}>
      <R.Track className="sketch relative h-2 w-full grow overflow-hidden bg-paper-deep">
        <R.Range className="absolute h-full bg-coral" />
      </R.Track>
      <R.Thumb className="sketch-btn sketch-focus block h-5 w-5 bg-card" />
    </R.Root>
  )
);
Slider.displayName = "Slider";
`);

wrap("switch", "Switch", `
export const Switch = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => (
    <R.Root ref={ref} className={cn("sketch-btn sketch-focus peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center bg-paper-deep transition-colors data-[state=checked]:bg-ink", className)} {...props}>
      <R.Thumb className="pointer-events-none block h-5 w-5 translate-x-0.5 rounded-full bg-card transition-transform data-[state=checked]:translate-x-[1.35rem]" />
    </R.Root>
  )
);
Switch.displayName = "Switch";
`);

wrap("tabs", "Tabs", `
export const Tabs = R.Root;
export const TabsList = forwardRef<ElementRef<typeof R.List>, ComponentPropsWithoutRef<typeof R.List>>(
  ({ className, ...props }, ref) => <R.List ref={ref} className={cn("sketch inline-flex h-11 items-center gap-1 bg-card p-1", className)} {...props} />
);
TabsList.displayName = "TabsList";
export const TabsTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("${itemClass} data-[state=active]:bg-peach", className)} {...props} />
);
TabsTrigger.displayName = "TabsTrigger";
export const TabsContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => <R.Content ref={ref} className={cn("font-body mt-4 outline-none", className)} {...props} />
);
TabsContent.displayName = "TabsContent";
`);

wrap("toast", "Toast", `
export const ToastProvider = R.Provider;
export const ToastViewport = forwardRef<ElementRef<typeof R.Viewport>, ComponentPropsWithoutRef<typeof R.Viewport>>(
  ({ className, ...props }, ref) => <R.Viewport ref={ref} className={cn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:top-auto sm:right-0 sm:bottom-0 sm:flex-col md:max-w-[420px]", className)} {...props} />
);
ToastViewport.displayName = "ToastViewport";
export const Toast = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("${contentClass} relative flex w-full items-center justify-between gap-4 p-4", className)} {...props} />
);
Toast.displayName = "Toast";
export const ToastTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-sm", className)} {...props} />
);
ToastTitle.displayName = "ToastTitle";
export const ToastDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body text-sm text-graphite", className)} {...props} />
);
ToastDescription.displayName = "ToastDescription";
export const ToastClose = R.Close;
export const ToastAction = R.Action;
`);

wrap("toggle", "Toggle", `
export const Toggle = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("${triggerClass} data-[state=on]:bg-peach", className)} {...props} />
);
Toggle.displayName = "Toggle";
`);

wrap("toggle-group", "ToggleGroup", `
export const ToggleGroup = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("flex items-center gap-1", className)} {...props} />
);
ToggleGroup.displayName = "ToggleGroup";
export const ToggleGroupItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("${triggerClass} data-[state=on]:bg-peach", className)} {...props} />
);
ToggleGroupItem.displayName = "ToggleGroupItem";
`);

wrap("toolbar", "Toolbar", `
export const Toolbar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch flex items-center gap-1 bg-card p-1", className)} {...props} />
);
Toolbar.displayName = "Toolbar";
export const ToolbarButton = forwardRef<ElementRef<typeof R.Button>, ComponentPropsWithoutRef<typeof R.Button>>(
  ({ className, ...props }, ref) => <R.Button ref={ref} className={cn("${triggerClass}", className)} {...props} />
);
ToolbarButton.displayName = "ToolbarButton";
export const ToolbarSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("mx-1 w-px self-stretch bg-paper-deep", className)} {...props} />
);
ToolbarSeparator.displayName = "ToolbarSeparator";
export const ToolbarLink = R.Link;
export const ToolbarToggleGroup = R.ToggleGroup;
export const ToolbarToggleItem = R.ToggleItem;
`);

wrap("tooltip", "Tooltip", `
export const TooltipProvider = R.Provider;
export const Tooltip = R.Root;
export const TooltipTrigger = R.Trigger;
export const TooltipContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, sideOffset = 6, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} sideOffset={sideOffset} className={cn("sketch z-50 bg-ink px-3 py-1.5 font-body text-sm text-paper", className)} {...props} />
    </R.Portal>
  )
);
TooltipContent.displayName = "TooltipContent";
`);

// OTP + Password Toggle — may exist on newer radix-ui
wrap("one-time-password-field", "OneTimePasswordField", `
export const OneTimePasswordField = R.Root;
export const OneTimePasswordFieldInput = forwardRef<ElementRef<typeof R.Input>, ComponentPropsWithoutRef<typeof R.Input>>(
  ({ className, ...props }, ref) => <R.Input ref={ref} className={cn("sketch-input sketch-focus font-display h-12 w-10 bg-card text-center text-lg", className)} {...props} />
);
OneTimePasswordFieldInput.displayName = "OneTimePasswordFieldInput";
export const OneTimePasswordFieldHiddenInput = R.HiddenInput;
`);

wrap("password-toggle-field", "PasswordToggleField", `
export const PasswordToggleField = R.Root;
export const PasswordToggleFieldInput = forwardRef<ElementRef<typeof R.Input>, ComponentPropsWithoutRef<typeof R.Input>>(
  ({ className, ...props }, ref) => <R.Input ref={ref} className={cn("sketch-input sketch-focus font-body w-full bg-card px-4 py-3 pr-12", className)} {...props} />
);
PasswordToggleFieldInput.displayName = "PasswordToggleFieldInput";
export const PasswordToggleFieldToggle = forwardRef<ElementRef<typeof R.Toggle>, ComponentPropsWithoutRef<typeof R.Toggle>>(
  ({ className, ...props }, ref) => <R.Toggle ref={ref} className={cn("sketch-focus absolute top-1/2 right-2 -translate-y-1/2 px-2 py-1 text-sm text-graphite", className)} {...props} />
);
PasswordToggleFieldToggle.displayName = "PasswordToggleFieldToggle";
export const PasswordToggleFieldIcon = R.Icon;
`);

for (const f of files) {
  writeFileSync(join(dir, f.file), f.body);
  console.log("wrote", f.file);
}
console.log("done", files.length);
