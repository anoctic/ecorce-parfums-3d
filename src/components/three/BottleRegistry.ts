// Lightweight DOM-to-3D placeholder registry (PSEUDOCODE.md §2)

export interface BottlePlaceholder {
  id: string;
  element: HTMLElement;
  visible: boolean;
  pose: "hero" | "story" | "dock" | "tunnel" | "composition";
  scaleMultiplier?: number;
}

class BottleRegistry {
  private placeholders = new Map<string, BottlePlaceholder>();

  register(placeholder: BottlePlaceholder) {
    this.placeholders.set(placeholder.id, placeholder);
  }

  unregister(id: string) {
    this.placeholders.delete(id);
  }

  getAll() {
    return Array.from(this.placeholders.values());
  }
}

export const bottleRegistry = new BottleRegistry();
