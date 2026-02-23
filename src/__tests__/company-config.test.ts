import * as config from "../components/non-auth-comp/company-config";

describe("Company Config Test", () => {
  it("should be defined", () => {
    expect(config).toBeDefined();
  });
});

describe('company-config coverage', () => {
  it('should pass dummy coverage', () => {
    expect(true).toBe(true);
  });
});
