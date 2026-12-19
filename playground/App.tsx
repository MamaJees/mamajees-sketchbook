import { useMemo, useState, type ComponentType } from "react";
import * as Lucide from "lucide-react";
import {
  RoughFilters,
  DoodlatarRoughFilters,
  Button,
  Input,
  QuantityPicker,
  Textarea,
  Card,
  Badge,
  ScribbleLink,
  PhotoFrame,
  PhotoCarousel,
  FocusLens,
  ProductCard,
  Doodlatar,
  Squiggle,
  Sun,
  Moon,
  Monitor,
  WashiTape,
  SketchScene,
  SketchAnimateProvider,
  SketchCursors,
  SketchThemeLab,
  SketchFieldCompanion,
  useSketchTheme,
  doodlize,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  Checkbox,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  Label,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Separator,
  Slider,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
  WarmTooltipProvider,
  WarmTooltip,
  WarmTooltipTrigger,
  WarmTooltipContent,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  Avatar,
  AvatarFallback,
  AspectRatio,
  ScrollArea,
  PasswordToggleField,
  PasswordToggleFieldInput,
  PasswordToggleFieldToggle,
  getDoodlatarTraits,
  seedForCritter,
  type Critter,
  OneTimePasswordField,
  OneTimePasswordFieldInput,
} from "@mamajees/sketchbook";
import { ArrowRight, ShoppingCart, doodleLucideNames } from "@mamajees/sketchbook/icons";

const CRITTER_DEMOS: Critter[] = ["blob", "cat", "bean", "bird", "chilli"];

const CAROUSEL_DEMO_IMAGES = [
  {
    src: "https://picsum.photos/seed/mamajees-karahi/640/480",
    alt: "Karahi in a hand-drawn bowl",
  },
  {
    src: "https://picsum.photos/seed/mamajees-sobat/640/480",
    alt: "Balochi sobat platter",
  },
  {
    src: "https://picsum.photos/seed/mamajees-shawl/640/480",
    alt: "Embroidered shawl detail",
  },
];

const doodleIconCache = new Map<string, ComponentType<{ className?: string }>>();

function getDoodleLucideIcon(name: string) {
  let Icon = doodleIconCache.get(name);
  if (!Icon) {
    const Base = (Lucide as Record<string, unknown>)[name];
    if (typeof Base !== "object" && typeof Base !== "function") return null;
    Icon = doodlize(Base as Parameters<typeof doodlize>[0]);
    doodleIconCache.set(name, Icon);
  }
  return Icon;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="scroll-mt-28 space-y-4 border-b border-paper-deep/40 py-12 last:border-0">
      <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">{title}</h2>
      <Squiggle />
      <div className="space-y-4 pt-2">{children}</div>
    </section>
  );
}

function QuantityPickerDemo() {
  const [qty, setQty] = useState(1);
  const [capped, setCapped] = useState(2);
  return (
    <div className="space-y-4">
      <p className="font-body text-sm text-graphite">
        Accent − / + buttons, paper quantity field. 44×44 taps, keyboard arrows, honors{" "}
        <code className="text-pen">prefers-reduced-motion</code>.
      </p>
      <div className="flex flex-wrap items-start gap-8">
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="qty-karahi" className="block">
            Chicken karahi
          </Label>
          <QuantityPicker id="qty-karahi" label="Chicken karahi quantity" value={qty} onValueChange={setQty} />
          <p className="font-body min-h-5 text-sm text-graphite">Selected: {qty}</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="qty-capped" className="block">
            Max 4
          </Label>
          <QuantityPicker
            id="qty-capped"
            label="Capped quantity"
            min={1}
            max={4}
            value={capped}
            onValueChange={setCapped}
          />
          <p className="font-body min-h-5 text-sm text-graphite">Selected: {capped}</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label className="block">Disabled</Label>
          <QuantityPicker label="Disabled quantity" defaultValue={3} disabled />
          <p className="font-body min-h-5 text-sm text-graphite">Unavailable</p>
        </div>
      </div>
    </div>
  );
}

function CarouselRandomDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-graphite">
        Picks polaroid, calendar, or washi per navigation. Re-roll remounts with a fresh first pick.
      </p>
      <Button type="button" variant="sketch" onClick={() => setKey((k) => k + 1)}>
        Re-roll mount
      </Button>
      <PhotoCarousel
        key={key}
        className="max-w-lg"
        transition="random"
        images={CAROUSEL_DEMO_IMAGES}
      />
    </div>
  );
}

function CarouselAutoScrollDemo() {
  const [ms, setMs] = useState(4000);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-graphite">
        Optional <code className="text-pen">autoScrollMs</code> advances on a timer. Hover or
        press-hold on the carousel pauses; leave to resume. Honors{" "}
        <code className="text-pen">prefers-reduced-motion</code>.
      </p>
      <label className="font-hand flex flex-wrap items-center gap-2 text-sm text-ink">
        Interval
        <select
          className="sketch-input min-h-10 rounded-md px-2"
          value={ms}
          onChange={(e) => setMs(Number(e.target.value))}
        >
          <option value={2500}>2.5s</option>
          <option value={4000}>4s</option>
          <option value={6000}>6s</option>
          <option value={0}>Off</option>
        </select>
      </label>
      <PhotoCarousel
        className="max-w-lg"
        transition="polaroid"
        autoScrollMs={ms || undefined}
        images={CAROUSEL_DEMO_IMAGES}
      />
    </div>
  );
}

function LucideDoodleGallery() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? doodleLucideNames.filter((n) => n.toLowerCase().includes(q))
      : doodleLucideNames;
    return list.slice(0, 96);
  }, [query]);

  return (
    <div className="space-y-4">
      <p className="font-body text-sm text-graphite">
        {doodleLucideNames.length} Lucide icons, doodlized. Import from{" "}
        <code className="text-pen">@mamajees/sketchbook/icons</code> — see ATTRIBUTION.md.
      </p>
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search icons…"
        className="max-w-md"
        aria-label="Search doodle icons"
      />
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-12">
        {filtered.map((name) => {
          const Icon = getDoodleLucideIcon(name);
          if (!Icon) return null;
          return (
            <div
              key={name}
              className="flex flex-col items-center gap-1 p-1.5 text-pen"
              title={name}
            >
              <Icon className="size-4" />
              <span className="font-body max-w-full truncate text-[9px] text-graphite">{name}</span>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <p className="font-body text-sm text-graphite">No icons match “{query}”.</p>
      )}
    </div>
  );
}

export function App() {
  const { theme, setTheme, resolved } = useSketchTheme();
  const [seed, setSeed] = useState("mama@jees.com");
  const [progress] = useState(62);
  const [slider, setSlider] = useState([40]);
  const [alive, setAlive] = useState(true);
  const [cursors, setCursors] = useState(true);

  return (
    <TooltipProvider>
      <RoughFilters />
      <DoodlatarRoughFilters />
      <SketchCursors enabled={cursors} />
      <SketchAnimateProvider animate={alive} className="sketch-canvas min-h-screen">
        <header className="sticky top-0 z-40 border-b border-paper-deep/30 bg-paper/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="font-display text-xl tracking-tight text-ink md:text-2xl">
                MamaJees Sketchbook
              </p>
              <p className="font-body text-sm text-graphite">@mamajees/sketchbook · Radix + doodles</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="font-body flex items-center gap-2 text-sm text-ink">
                <Switch checked={alive} onCheckedChange={setAlive} aria-label="Alive boil" />
                Alive
              </label>
              <label className="font-body flex items-center gap-2 text-sm text-ink">
                <Switch checked={cursors} onCheckedChange={setCursors} aria-label="Shar Mouse cursors" />
                Cursors
              </label>
              <div className="flex items-center gap-1" role="group" aria-label="Theme">
                {(
                  [
                    ["light", Sun],
                    ["system", Monitor],
                    ["dark", Moon],
                  ] as const
                ).map(([value, Icon]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    className={`sketch-btn sketch-focus flex h-10 w-10 items-center justify-center ${
                      theme === value ? "bg-peach" : "bg-transparent"
                    }`}
                    aria-pressed={theme === value}
                    title={value}
                  >
                    <Icon className="h-5 w-5 text-pen" />
                  </button>
                ))}
                <span className="ml-2 font-body text-xs text-graphite">resolved: {resolved}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-5 pb-24">
          <div className="pt-14 pb-4">
            <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
              Component gallery
            </h1>
            <p className="font-body mt-3 max-w-prose text-lg text-graphite">
              Bright sketchbook paper, orange accent in light / blue in dark — sketch borders boil when Alive is on.
            </p>
            <p className="font-urdu mt-3 text-3xl font-bold" lang="ur" dir="rtl">
              ماما جیز سکیچ بک
            </p>
            <p className="font-urdu-body mt-1 max-w-prose text-base text-graphite" lang="ur" dir="rtl">
              کاغذ، خاکے، اور باورچی خانے کی یادیں — یہ سکیچ بک اسٹورفرنٹ کے لیے ہے۔
            </p>
          </div>

          <Section title="Theme lab">
            <SketchThemeLab appearance={resolved} />
          </Section>

          <Section title="Gaze companion">
            <p className="font-body text-sm text-graphite">
              Eyes follow the caret while you type. On password fields with{" "}
              <code className="text-pen">lookAwayOnReveal</code>, Show closes the lids.
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              <SketchFieldCompanion seed={seed}>
                <Label htmlFor="gaze-email">Email</Label>
                <Input id="gaze-email" type="email" placeholder="you@example.com" className="mt-2" />
              </SketchFieldCompanion>
              <SketchFieldCompanion seed={seed} lookAwayOnReveal>
                <Label>Password</Label>
                <PasswordToggleField className="mt-2">
                  <PasswordToggleFieldInput defaultValue="karahi!" autoComplete="current-password" />
                  <PasswordToggleFieldToggle />
                </PasswordToggleField>
              </SketchFieldCompanion>
            </div>
          </Section>

          <Section title="Scene & decorations">
            <p className="font-body text-sm text-graphite">
              Login-style atmosphere from the package: washi tape, sun/moon/stars, accent squiggle.
            </p>
            <div className="relative mx-auto max-w-md">
              <Card className="relative overflow-visible pt-8">
                <WashiTape className="-top-3 left-6 -rotate-6" />
                <WashiTape className="right-8 -bottom-3 rotate-3" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-ink">Kitchen note</p>
                    <Squiggle className="mt-1" />
                    <p className="font-body mt-3 text-sm text-graphite">
                      Pasted card on paper with washi — same grammar as custom-login doodle chrome.
                    </p>
                  </div>
                  <SketchScene />
                </div>
              </Card>
            </div>
          </Section>

          <Section title="Typography">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="font-body text-xs tracking-wide text-graphite uppercase">
                  Heading · Shantell Sans Variable · weight 700 · INFM 90
                </p>
                <p className="font-display text-4xl tracking-tight text-ink md:text-5xl">
                  MamaJees kitchen notes
                </p>
                <p
                  className="font-display text-2xl text-ink"
                  style={{ fontVariationSettings: '"INFM" 0' }}
                >
                  Same face, INFM 0 (no bounce)
                </p>
                <p className="font-display text-2xl text-ink">Same face, INFM 90 (bounce)</p>
              </div>
              <div className="space-y-3">
                <p className="font-body text-xs tracking-wide text-graphite uppercase">
                  Body · Farsan · weight 400
                </p>
                <p className="font-body text-lg leading-relaxed text-ink">
                  Farsan carries paragraphs, labels, and form copy — the quiet hand next to Shantell’s
                  marker bounce. Order karahi for Friday, leave a note for the kitchen.
                </p>
                <p className="font-body text-sm text-graphite">
                  Smaller body for meta and helper text (also Farsan).
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <p className="font-body text-xs tracking-wide text-graphite uppercase">
                  Urdu display · Marhey
                </p>
                <p className="font-urdu text-3xl font-bold text-ink" lang="ur" dir="rtl">
                  تازہ کاراہی
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-body text-xs tracking-wide text-graphite uppercase">
                  Urdu body · Noto Nastaliq Urdu
                </p>
                <p className="font-urdu-body text-base text-graphite" lang="ur" dir="rtl">
                  گھریلو ذائقے، کریم کاغذ پر خاکے — اسٹورفرنٹ کے لیے۔
                </p>
              </div>
            </div>
          </Section>

          <Section title="Doodlatar">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <label className="font-body flex min-w-0 flex-1 flex-col gap-2">
                <span className="font-hand text-sm text-graphite">Seed</span>
                <Input value={seed} onChange={(e) => setSeed(e.target.value)} className="w-full max-w-md" />
                <span className="text-xs text-graphite">
                  {getDoodlatarTraits(seed).critter} · {getDoodlatarTraits(seed).mouth}
                  {getDoodlatarTraits(seed).accessory !== "none"
                    ? ` · ${getDoodlatarTraits(seed).accessory}`
                    : ""}
                </span>
              </label>
              <div className="flex items-center gap-3 self-start sm:self-center">
                <Doodlatar seed={seed} name="Mama Jees" size="large" />
                <Doodlatar seed={seed} name="Mama Jees" size="base" />
                <Doodlatar seed={seed} name="Mama Jees" size="small" />
              </div>
            </div>
            <p className="font-body text-sm text-graphite">Pick a critter:</p>
            <div className="flex flex-wrap gap-5">
              {CRITTER_DEMOS.map((critter) => {
                const s = seedForCritter(critter);
                return (
                  <button
                    key={critter}
                    type="button"
                    className="sketch-focus flex w-16 flex-col items-center gap-2"
                    onClick={() => setSeed(s)}
                  >
                    <Doodlatar seed={s} size="base" badge={false} />
                    <span className="font-hand text-xs text-graphite">{critter}</span>
                  </button>
                );
              })}
            </div>
          </Section>

          <Section title="Alive boil">
            <p className="font-body text-sm text-graphite">
              Header <span className="text-ink">Alive</span> toggles{" "}
              <code className="text-pen">SketchAnimateProvider</code>. Per-control{" "}
              <code className="text-pen">animate</code> forces on or off.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <p className="font-display text-lg text-ink">Forced on</p>
                <Squiggle animate />
                <div className="flex flex-wrap items-center gap-3">
                  <Button animate leadingIcon={<ShoppingCart />}>
                    Wiggle CTA
                  </Button>
                  <Badge animate tone="peach">
                    boiling
                  </Badge>
                  <ScribbleLink animate href="#alive">
                    crawling underline
                  </ScribbleLink>
                </div>
                <Input animate placeholder="Boiling border…" className="max-w-xs" />
              </div>
              <div className="space-y-3">
                <p className="font-display text-lg text-ink">Forced off</p>
                <Squiggle animate={false} />
                <div className="flex flex-wrap items-center gap-3">
                  <Button animate={false} variant="outline">
                    Still outline
                  </Button>
                  <Badge animate={false} tone="sky">
                    static
                  </Badge>
                  <ScribbleLink animate={false} href="#alive">
                    still underline
                  </ScribbleLink>
                </div>
                <Input animate={false} placeholder="Static border…" className="max-w-xs" />
              </div>
            </div>
          </Section>

          <Section title="Buttons & links">
            <div className="flex flex-wrap items-center gap-3">
              <Button leadingIcon={<ShoppingCart />}>Primary order</Button>
              <Button variant="secondary" trailingIcon={<ArrowRight />}>
                Order via WhatsApp
              </Button>
              <Button variant="ghost">Ghost note</Button>
              <Button asChild variant="primary">
                <a href="#buttons">Link as primary</a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#buttons">Link as secondary</a>
              </Button>
              <ScribbleLink href="#buttons">Scribble link</ScribbleLink>
            </div>
          </Section>

          <Section title="Inputs">
            <div className="grid max-w-md gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label>Password</Label>
                <PasswordToggleField>
                  <PasswordToggleFieldInput defaultValue="" autoComplete="current-password" />
                  <PasswordToggleFieldToggle />
                </PasswordToggleField>
              </div>
              <div className="space-y-2">
                <Label>OTP</Label>
                <OneTimePasswordField className="flex gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <OneTimePasswordFieldInput key={i} />
                  ))}
                </OneTimePasswordField>
              </div>
              <Textarea placeholder="Special instructions…" />
            </div>
          </Section>

          <Section title="Quantity picker">
            <QuantityPickerDemo />
          </Section>

          <Section title="Cards & badges">
            <div className="grid gap-6 md:grid-cols-2">
              <ProductCard
                title="Chicken karahi"
                titleUr="چکن کڑاہی"
                price="Rs. 1,200"
                badge="Advance order"
                href="#cards"
              >
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge tone="peach">Fresh</Badge>
                  <Badge tone="sky">Frozen</Badge>
                </div>
              </ProductCard>
              <Card tone="note">
                <h3 className="font-display text-xl">Note card</h3>
                <p className="mt-2">Sky wash for promos and kitchen notes.</p>
              </Card>
            </div>
            <PhotoFrame className="mt-4">
                <div className="flex h-40 w-56 items-center justify-center bg-peach/40 font-hand text-ink">
                  Food photo
                </div>
            </PhotoFrame>
          </Section>

          <Section title="Photo carousel — Polaroid">
            <p className="font-body text-sm text-graphite">
              Tip and slide the top print; next sits underneath. Arrow keys when the stage is
              focused. Active slide fills the frame (lens + plain img).
            </p>
            <PhotoCarousel
              className="max-w-lg"
              transition="polaroid"
              images={CAROUSEL_DEMO_IMAGES}
            />
          </Section>

          <Section title="Photo carousel — Calendar tear">
            <p className="font-body text-sm text-graphite">
              Rough edge tear-down via clip-path. Reduced motion = opacity swap only.
            </p>
            <PhotoCarousel
              className="max-w-lg"
              transition="calendar"
              images={CAROUSEL_DEMO_IMAGES}
            />
          </Section>

          <Section title="Photo carousel — Washi peel">
            <p className="font-body text-sm text-graphite">
              Tape lifts, then a corner peel / flip.
            </p>
            <PhotoCarousel
              className="max-w-lg"
              transition="washi"
              images={CAROUSEL_DEMO_IMAGES}
            />
          </Section>

          <Section title="Photo carousel — Random">
            <CarouselRandomDemo />
          </Section>

          <Section title="Photo carousel — Auto scroll">
            <CarouselAutoScrollDemo />
          </Section>

          <Section title="Focus lens">
            <p className="font-body text-sm text-graphite">
              Default <code className="text-pen">activation=&quot;auto&quot;</code> (hover on
              mouse, press on touch). Override with <code className="text-pen">hover</code> /{" "}
              <code className="text-pen">press</code>. Enter/Space pins; Escape clears.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <p className="font-hand text-sm text-ink">Hover</p>
                <div className="sketch-tilt sketch relative overflow-visible bg-card p-2">
                  <WashiTape className="absolute -top-2 left-8 z-10 -rotate-6" />
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0">
                      <FocusLens
                        className="h-full w-full"
                        src={CAROUSEL_DEMO_IMAGES[0]!.src}
                        alt={CAROUSEL_DEMO_IMAGES[0]!.alt}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-hand text-sm text-ink">Press</p>
                <div className="sketch-tilt sketch relative overflow-visible bg-card p-2">
                  <WashiTape className="absolute -top-2 left-8 z-10 -rotate-6" />
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0">
                      <FocusLens
                        activation="press"
                        className="h-full w-full"
                        src={CAROUSEL_DEMO_IMAGES[1]!.src}
                        alt={CAROUSEL_DEMO_IMAGES[1]!.alt}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          <Section title="Warm tooltip">
            <p className="font-body text-sm text-graphite">
              First tip waits; siblings open instantly while the group stays warm. Navy{" "}
              <code className="text-pen">Tooltip</code> remains for generic ink tips.
            </p>
            <WarmTooltipProvider>
              <div className="flex flex-wrap gap-3">
                <WarmTooltip>
                  <WarmTooltipTrigger asChild>
                    <Button variant="sketch">Spice</Button>
                  </WarmTooltipTrigger>
                  <WarmTooltipContent>Chef-set heat — peach paper tip.</WarmTooltipContent>
                </WarmTooltip>
                <WarmTooltip>
                  <WarmTooltipTrigger asChild>
                    <Button variant="sketch">Allergens</Button>
                  </WarmTooltipTrigger>
                  <WarmTooltipContent>Contains gluten &amp; dairy.</WarmTooltipContent>
                </WarmTooltip>
                <WarmTooltip>
                  <WarmTooltipTrigger asChild>
                    <Button variant="sketch">Lead time</Button>
                  </WarmTooltipTrigger>
                  <WarmTooltipContent>About 4 hours advance notice.</WarmTooltipContent>
                </WarmTooltip>
              </div>
            </WarmTooltipProvider>
          </Section>

          <Section title="Doodlized Lucide icons">
            <LucideDoodleGallery />
          </Section>

          <Section title="Dialog & alert">
            <div className="flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="sketch">Open dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>Ready to order?</DialogTitle>
                  <DialogDescription>Sketch overlay keeps focus trapped the Radix way.</DialogDescription>
                  <div className="mt-4 flex justify-end gap-2">
                    <Button>Confirm</Button>
                  </div>
                </DialogContent>
              </Dialog>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="sketch">Alert dialog</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogTitle>Clear the cart?</AlertDialogTitle>
                  <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                  <div className="mt-4 flex justify-end gap-2">
                    <AlertDialogCancel asChild>
                      <Button variant="sketch">Cancel</Button>
                    </AlertDialogCancel>
                    <AlertDialogAction asChild>
                      <Button>Clear</Button>
                    </AlertDialogAction>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Section>

          <Section title="Menus">
            <div className="flex flex-wrap gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="sketch">Dropdown</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Fresh storefront</DropdownMenuItem>
                  <DropdownMenuItem>Frozen</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Catering</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ContextMenu>
                <ContextMenuTrigger className="sketch flex h-24 w-48 items-center justify-center bg-card text-sm text-graphite">
                  Right-click me
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem>Add to cart</ContextMenuItem>
                  <ContextMenuItem>Share</ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
              <Menubar>
                <MenubarMenu>
                  <MenubarTrigger>File</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>New order</MenubarItem>
                    <MenubarItem>Export</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                  <MenubarTrigger>Edit</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>Copy</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
            </div>
          </Section>

          <Section title="Disclosure">
            <Accordion type="single" collapsible className="max-w-lg">
              <AccordionItem value="a">
                <AccordionTrigger>What is spice level?</AccordionTrigger>
                <AccordionContent>We mark heat with a chilli doodle, not a generic badge row.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>Delivery windows</AccordionTrigger>
                <AccordionContent>Same-day for fresh; frozen ships next batch.</AccordionContent>
              </AccordionItem>
            </Accordion>
            <Collapsible className="mt-4 max-w-lg">
              <CollapsibleTrigger asChild>
                <Button variant="sketch">Toggle collapsible</Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="font-body mt-3 text-graphite">
                Extra notes tuck away without a modal.
              </CollapsibleContent>
            </Collapsible>
          </Section>

          <Section title="Tabs, toggle, toolbar">
            <Tabs defaultValue="menu">
              <TabsList>
                <TabsTrigger value="menu">Menu</TabsTrigger>
                <TabsTrigger value="kitchen">Kitchen</TabsTrigger>
              </TabsList>
              <TabsContent value="menu">Storefront copy stays on cream paper.</TabsContent>
              <TabsContent value="kitchen">Admin stays navy — not this package.</TabsContent>
            </Tabs>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Toggle aria-label="Bold">B</Toggle>
              <ToggleGroup type="single" defaultValue="m">
                <ToggleGroupItem value="s">S</ToggleGroupItem>
                <ToggleGroupItem value="m">M</ToggleGroupItem>
                <ToggleGroupItem value="l">L</ToggleGroupItem>
              </ToggleGroup>
              <Toolbar aria-label="Formatting">
                <ToolbarButton>Cut</ToolbarButton>
                <ToolbarButton>Copy</ToolbarButton>
                <ToolbarSeparator />
                <ToolbarButton>Paste</ToolbarButton>
              </Toolbar>
            </div>
          </Section>

          <Section title="Form controls">
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 font-body text-sm">
                <Checkbox defaultChecked id="c1" />
                Remember me
              </label>
              <RadioGroup defaultValue="fresh" className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="fresh" id="r1" /> Fresh
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="frozen" id="r2" /> Frozen
                </label>
              </RadioGroup>
              <div className="flex items-center gap-2">
                <Switch id="sw" />
                <Label htmlFor="sw">Notify</Label>
              </div>
            </div>
            <div className="mt-6 max-w-sm space-y-4">
              <Select defaultValue="karachi">
                <SelectTrigger>
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="karachi">Karachi</SelectItem>
                  <SelectItem value="lahore">Lahore</SelectItem>
                  <SelectItem value="islamabad">Islamabad</SelectItem>
                </SelectContent>
              </Select>
              <Slider value={slider} onValueChange={setSlider} max={100} step={1} />
              <Progress value={progress} />
            </div>
          </Section>

          <Section title="Overlay helpers">
            <div className="flex flex-wrap items-center gap-6">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="sketch">Popover</Button>
                </PopoverTrigger>
                <PopoverContent className="space-y-3">
                  <p className="font-hand text-lg font-semibold text-ink">Pickup window</p>
                  <Squiggle />
                  <p className="text-sm text-graphite">
                    Today 5–7pm · leave a note for the kitchen if you need mild spice.
                  </p>
                  <div className="flex justify-end gap-2">
                    <PopoverClose asChild>
                      <Button variant="sketch" className="min-h-9 px-4 py-2 text-base">
                        Close
                      </Button>
                    </PopoverClose>
                    <Button className="min-h-9 px-4 py-2 text-base">Confirm</Button>
                  </div>
                </PopoverContent>
              </Popover>
              <HoverCard openDelay={120} closeDelay={80}>
                <HoverCardTrigger asChild>
                  <ScribbleLink href="#hover" className="font-hand text-lg">
                    Karahi special
                  </ScribbleLink>
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="bg-peach/50 px-4 pt-4 pb-3">
                    <div className="flex items-start gap-3">
                      <Doodlatar seed="karahi-preview" size="base" badge={false} />
                      <div className="min-w-0">
                        <p className="font-hand text-lg font-semibold text-ink">Chicken karahi</p>
                        <p className="font-urdu text-base" lang="ur" dir="rtl">
                          چکن کڑاہی
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 px-4 py-3">
                    <p className="text-sm text-graphite">
                      Homemade gravy, fresh roti on the side. Hover for a quiet peek — no modal needed.
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="peach">Fresh</Badge>
                      <span className="font-hand text-xl font-semibold tabular-nums text-ink">Rs 890</span>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="sketch">Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>Navy ink tip</TooltipContent>
              </Tooltip>
            </div>
          </Section>

          <Section title="Media & scroll">
            <p className="font-body text-sm text-graphite">
              Page scrollbar is doodled in <code className="text-pen">utilities.css</code>.{" "}
              <code className="text-pen">ScrollArea</code> mounts{" "}
              <code className="text-pen">SketchScrollbar</code> (rough ink thumb).
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <AspectRatio ratio={16 / 9} className="sketch overflow-hidden bg-sky">
                <div className="flex h-full items-center justify-center font-display">16:9</div>
              </AspectRatio>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>MJ</AvatarFallback>
                </Avatar>
                <Doodlatar seed="avatar-demo" name="Ayesha" />
              </div>
            </div>
            <ScrollArea className="sketch mt-4 h-32 w-full max-w-md bg-card p-3">
              <p className="font-body pr-4 text-sm leading-relaxed text-graphite">
                {Array.from({ length: 12 })
                  .map((_, i) => `Line ${i + 1} — scroll area with sketch thumb.`)
                  .join(" ")}
              </p>
            </ScrollArea>
            <Separator className="my-6" />
          </Section>
        </main>
      </SketchAnimateProvider>
    </TooltipProvider>
  );
}
