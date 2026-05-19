const { sum, positive } = require('../index'); 

describe("testing math utilities", () => {

  it("sum function should equal to sum of the values", () => {
    const numbers = [1, 2, 3, 4];
    const result = sum(numbers);
    
    expect(result).toBe(10);
  });

  it("positive function should equal to positive values", () => {
    const mixedNumbers = [-5, 0, 10, -2, 7];
    const result = positive(mixedNumbers);
    
    expect(result).toEqual([10, 7]);
    
    expect(result.length).toBe(2);
  });

});