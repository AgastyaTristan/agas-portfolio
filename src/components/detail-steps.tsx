import { PixelIcon } from "./pixel-icons";

export type StepHandlers = {
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

type DetailStepsProps = Pick<StepHandlers, "onPrevious" | "onNext"> & {
  previous: string;
  next: string;
  /** On phones a long name makes way for the plain word. */
  plainOnPhone?: boolean;
};

export function DetailSteps({ previous, next, plainOnPhone = false, onPrevious, onNext }: DetailStepsProps) {
  const button = "flex min-h-11 items-center gap-3 text-label font-semibold hover:text-kombi";
  const name = plainOnPhone ? "hidden md:inline" : "";

  return (
    <div className="flex items-center justify-between gap-6">
      <button type="button" aria-label={`Previous: ${previous}`} onClick={onPrevious} className={button}>
        <PixelIcon name="previous" className="hidden w-10 md:block" />
        <span className={name}>{previous}</span>
        {plainOnPhone && <span className="md:hidden">Previous</span>}
      </button>
      <button type="button" aria-label={`Next: ${next}`} onClick={onNext} className={`${button} text-right`}>
        <span className={name}>{next}</span>
        {plainOnPhone && <span className="md:hidden">Next</span>}
        <PixelIcon name="next" className="hidden w-10 md:block" />
      </button>
    </div>
  );
}

export function CloseButton({ onClose, className = "" }: { onClose: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className={`flex h-11 items-center justify-center text-label font-semibold md:w-11 ${className}`}
    >
      <span className="md:sr-only">Close</span>
      <PixelIcon name="close" className="hidden size-7 md:block" />
    </button>
  );
}
