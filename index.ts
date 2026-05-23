class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  size(): number {
    return this.items.length;
  }
}

class HanoiTower<T> {
  private towers: Record<string, Stack<T>>;
  private moves: string[] = [];

  constructor(
    private left: string = "First",
    private right: string = "Second",
    private middle: string = "Third"
  ) {
    this.towers = {
      [this.left]: new Stack<T>(),
      [this.middle]: new Stack<T>(),
      [this.right]: new Stack<T>(),
    };
  }

  addDisks(disks: T[]) {
    for (let i = 0; i < disks.length; i++) {
      this.towers[this.left].push(disks[i]);
    }
  }

  solve() {
    const n = this.towers[this.left].size();
    this.move(n, this.left, this.right, this.middle);
    console.log(this.moves.join("\n"));
  }

  private move(n: number, from: string, to: string, aux: string) {
    if (n === 0) return;

    this.move(n - 1, from, aux, to);

    const disk = this.towers[from].pop();

    if (disk !== undefined) {
      this.towers[to].push(disk);
      this.moves.push(`Переместить диск ${disk} с ${from} на ${to}`);
    }

    this.move(n - 1, aux, to, from);
  }
}

const hanoiNumber = new HanoiTower<number>();
hanoiNumber.addDisks([3, 2, 1]);
hanoiNumber.solve();

console.log();

const hanoiString = new HanoiTower<string>("A", "C", "B");
hanoiString.addDisks(["C", "B", "A"]);
hanoiString.solve();

