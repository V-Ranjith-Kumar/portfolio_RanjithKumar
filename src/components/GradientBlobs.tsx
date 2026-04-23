export const GradientBlobs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="blob bg-primary/30 w-[40rem] h-[40rem] -top-40 -left-40 animate-blob" />
    <div className="blob bg-accent/25 w-[35rem] h-[35rem] top-1/3 -right-40 animate-blob" style={{ animationDelay: "4s" }} />
    <div className="blob bg-primary-deep/30 w-[30rem] h-[30rem] -bottom-40 left-1/3 animate-blob" style={{ animationDelay: "8s" }} />
  </div>
);
