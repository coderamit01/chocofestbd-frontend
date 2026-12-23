type DashboardGreetingProps = {
  name: string;
  date: string;
};

export function DashboardGreeting({ name, date }: DashboardGreetingProps) {
  return (
    <header className="flex flex-col gap-1.5">
      <h1 className="m-0 font-heading text-[28px] leading-[1.15] font-bold tracking-[-0.01em] text-ink max-[900px]:text-[22px]">Welcome, {name}</h1>
      <p className="m-0 text-[13.5px] leading-[1.4] text-ink-3">
        {date} · {name}
      </p>
    </header>
  );
}
