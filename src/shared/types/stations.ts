import { SearchItemType } from './search';
import { Track } from './track';

export interface StationId {
  type: string;
  tag: string;
}

export interface Icon {
  backgroundColor?: string;
  imageUrl: string;
}

export interface PossibleValue {
  value: string;
  name: string;
}

export interface RestrictionEnum {
  name: string;
  type: string;
  possibleValues: PossibleValue[];
}

export interface DiscreteScale {
  type: string;
  name: string;
  max: PossibleValue;
  min: PossibleValue;
}

export interface Restrictions {
  language?: RestrictionEnum;
  diversity?: RestrictionEnum;
  mood?: DiscreteScale;
  energy?: DiscreteScale;
}

export interface Restrictions2 {
  type: string;
  name: string;
  possibleValues: {
    name: string;
    value: string;
    imageUrl: string;
    serializedSeed: string;
  };
}

export interface Station {
  /**
   * Уникальный идентификатор станции
   */
  id: StationId;
  /**
   * Уникальный идентификатор станции, являющейся предком текущей
   */
  parentId?: StationId;
  /**
   * Название станции
   */
  name: string;
  /**
   * Иконка станции
   */
  icon: Icon;
  /**
   * Иконка станции
   */
  mtsIcon: Icon;
  /**
   * Ссылка на полное изображение
   */
  fullImageUrl?: string;
  /**
   * Ссылка на полную иконку
   */
  mtsFullImageUrl?: string;
  /**
   * Категория (тип) станции
   */
  idForFrom?: string;
  /**
   * Ограничения для настроек станции старого формата
   */
  restrictions?: Restrictions;
  /**
   * Ограничения для настроек станции
   */
  restrictions2?: Restrictions2;
}

export interface StationsItem {
  station: Station;
}

export interface RotorDashboard {
  dashboardId: string;
  pumpkin: boolean;
  stations: StationsItem[];
}

export type SequenceItem = {
  type: string;
  track: Track;
  liked: boolean;
  trackParameters: {
    bpm: number;
    hue: number;
    energy: number;
  };
};

export type StationTracksResult = {
  id: {
    type: string;
    tag: string;
  };
  sequence: SequenceItem[];
  batchId: string;
  pumpkin: boolean;
  radioSessionId: string;
};

export type WheelType = 'WAVE';

export interface WheelDataAgent {
  animationUri: string;
  cover: {
    uri: string;
    color: string;
  };
  entity: {
    type: SearchItemType;
  };
}

export interface WheelDataWave {
  description: string;
  name: string;
  seeds: string[];
}

export interface WheelData {
  agent: WheelDataAgent;
  wave: WheelDataWave;
}
export interface WheelItem {
  data: WheelData;
  description: string;
  id: string;
  style: string;
  type: WheelType;
}

export interface WheelService {
  wheelId: string;
  items: WheelItem[];
}
