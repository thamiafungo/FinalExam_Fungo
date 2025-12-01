import {
  countryExtractor,
  countryListLookup
} from "./language_spoken.jsx";

describe("Testing languageSpoken functions", () => {
  
  it("converts array of country data objects to array of countries", () => {
    const inputObject = [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" }
    ];

    const actualValue = countryExtractor(inputObject);

    expect(actualValue[0]).toEqual("Argentina");
    expect(actualValue).toContain("Belize");
    expect(actualValue[2] === "Bolivia").toBe(true);
    expect(actualValue[3]).toBeUndefined();
  });

  it("checks if countryListLookup returns a list through the callback", async () => {
    const mockCallback = jest.fn();

    await countryListLookup("spanish", mockCallback);

    expect(mockCallback).toHaveBeenCalled();
    expect(Array.isArray(mockCallback.mock.calls[0][0])).toBe(true);
  });

});
