import { Direction, GameProgress, ItemId, RoomId, ZoomTarget } from '../../types/game';
import { SoundEffect } from '../../utils/audio';

export interface RoomSceneProps {
  progress: GameProgress;
  selectedItem: ItemId | null;
  zoomTarget: ZoomTarget;
  onSetZoom: (target: ZoomTarget) => void;
  onMessage: (msg: string) => void;
  onPlaySfx: (sfx: SoundEffect) => void;
  onCollectItem: (item: ItemId, msg?: string) => void;
  onRemoveItem: (item: ItemId) => void;
  onReplaceItem: (oldItem: ItemId, newItem: ItemId, msg?: string) => void;
  onCollectFlyer: (id: number) => void;
  onUpdateFlags: (updater: (prev: GameProgress['flags']) => GameProgress['flags']) => void;
  onChangeRoom: (room: RoomId, dir?: Direction) => void;
  onTriggerEnding: () => void;
}
