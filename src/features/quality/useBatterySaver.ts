import { useEffect, useState } from 'react';

export interface BatteryLike {
  level: number;
  charging: boolean;
}

/** Battery-saver signal rule: only active when unplugged and low. */
export function shouldUseBatterySaver(battery: BatteryLike | null): boolean {
  if (!battery) return false;
  return !battery.charging && battery.level <= 0.2;
}

interface NavigatorBattery extends Navigator {
  getBattery?: () => Promise<BatteryLike & EventTarget>;
}

/**
 * Respects the platform Battery Status API where exposed. Headless/desktop
 * browsers without the API simply report false (no behaviour change).
 */
export function useBatterySaver(): boolean {
  const [saver, setSaver] = useState(false);
  useEffect(() => {
    const nav = navigator as NavigatorBattery;
    if (!nav.getBattery) return;
    let active = true;
    let battery: (BatteryLike & EventTarget) | null = null;
    const update = () => {
      if (active && battery) setSaver(shouldUseBatterySaver(battery));
    };
    void nav
      .getBattery()
      .then((b) => {
        if (!active) return;
        battery = b;
        update();
        b.addEventListener('levelchange', update);
        b.addEventListener('chargingchange', update);
      })
      .catch(() => {});
    return () => {
      active = false;
      battery?.removeEventListener('levelchange', update);
      battery?.removeEventListener('chargingchange', update);
    };
  }, []);
  return saver;
}
