// JS side of the ReadingNotification Capacitor plugin (android/.../ReadingNotificationPlugin.java):
// an ongoing notification with a live chronometer while the reading timer runs,
// the Android stand-in for the iOS Live Activity. A no-op in the browser.
import { Capacitor, registerPlugin } from '@capacitor/core';

type StartOpts = { title: string; text: string; startedAt: number };
type PauseOpts = { title: string; text: string };

interface ReadingNotificationPlugin {
  start(opts: StartOpts): Promise<void>;
  pause(opts: PauseOpts): Promise<void>;
  stop(): Promise<void>;
}

const native = registerPlugin<ReadingNotificationPlugin>('ReadingNotification');
const onDevice = Capacitor.isNativePlatform();
const quiet = (p: Promise<void>) => p.catch((e) => console.warn('ReadingNotification', e));

export const ReadingNotification = {
  start: (o: StartOpts) => (onDevice ? quiet(native.start(o)) : Promise.resolve()),
  pause: (o: PauseOpts) => (onDevice ? quiet(native.pause(o)) : Promise.resolve()),
  stop: () => (onDevice ? quiet(native.stop()) : Promise.resolve()),
};
