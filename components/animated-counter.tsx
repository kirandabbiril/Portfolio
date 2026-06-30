"use client";

import CountUp from "react-countup";

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  format = "integer",
  duration = 2.2,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  format?: "integer" | "decimal" | "compact";
  duration?: number;
}) {
  if (format === "decimal") {
    return (
      <CountUp
        end={value}
        decimals={2}
        duration={duration}
        prefix={prefix}
        suffix={suffix}
        enableScrollSpy
        scrollSpyOnce
      />
    );
  }

  if (format === "compact") {
    const display = value >= 1000 ? Math.round(value / 1000) : value;
    const compactSuffix = value >= 1000 ? "K" + suffix : suffix;
    return (
      <CountUp
        end={display}
        duration={duration}
        prefix={prefix}
        suffix={compactSuffix}
        enableScrollSpy
        scrollSpyOnce
      />
    );
  }

  return (
    <CountUp
      end={value}
      duration={duration}
      prefix={prefix}
      suffix={suffix}
      enableScrollSpy
      scrollSpyOnce
      separator=","
    />
  );
}
