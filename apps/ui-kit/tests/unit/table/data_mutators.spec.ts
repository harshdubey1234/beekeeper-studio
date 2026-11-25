import mutators from "../../../lib/components/table/mixins/data_mutators";

function cellWith(value: string) {
  return {
    getValue: () => value,
    getElement: () => document.createElement("a"),
    getColumn: () => ({ getDefinition: () => ({ formatterParams: { fk: false, isPK: false } }) }),
  };
}

describe("cellTooltip", () => {
  it("reads a unixtime in seconds as seconds", () => {
    expect(mutators.methods.cellTooltip(null, cellWith("1745019116") as any))
      .toBe("1745019116 (2025-04-18T23:31:56.000Z in unixtime)");
  });

  it("reads a unixtime in milliseconds as milliseconds", () => {
    expect(mutators.methods.cellTooltip(null, cellWith("1745019116000") as any))
      .toBe("1745019116000 (2025-04-18T23:31:56.000Z in unixtime)");
  });
});
