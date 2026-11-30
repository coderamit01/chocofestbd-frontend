type DashboardGreetingProps = {
  name: string;
  date: string;
};

export function DashboardGreeting({ name, date }: DashboardGreetingProps) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="m-0 font-heading text-[28px] leading-[1.2] font-bold tracking-[-0.02em] text-ink max-[900px]:text-[22px]">
        Welcome, {name}
      </h1>
      <p className="m-0 text-[13px] text-ink-3">
        {date} · {name}
      </p>
    </header>
  );
}
