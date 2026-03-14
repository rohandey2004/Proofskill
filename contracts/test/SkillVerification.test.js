const { expect } = require("chai");

describe("SkillVerification", function () {
  let skillVerification;
  let owner, developer, mentor;

  beforeEach(async function () {
    [owner, developer, mentor] = await ethers.getSigners();
    const SkillVerification = await ethers.getContractFactory("SkillVerification");
    skillVerification = await SkillVerification.deploy();
  });

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      expect(skillVerification.address).to.not.equal(0x0);
    });
  });

  describe("Verification Requests", function () {
    it("Should request verification", async function () {
      const skillName = "React";
      const projectHash = "QmTest123";

      const tx = await skillVerification
        .connect(developer)
        .requestVerification(skillName, projectHash);

      await expect(tx).to.emit(skillVerification, "VerificationRequested");
    });

    it("Should reject empty skill name", async function () {
      await expect(
        skillVerification
          .connect(developer)
          .requestVerification("", "QmTest123")
      ).to.be.revertedWith("Skill name cannot be empty");
    });
  });

  describe("Verification Approval", function () {
    beforeEach(async function () {
      await skillVerification
        .connect(developer)
        .requestVerification("React", "QmTest123");
    });

    it("Should approve verification", async function () {
      const signature = "0x123abc";
      const tx = await skillVerification
        .connect(mentor)
        .approveVerification(0, signature);

      await expect(tx).to.emit(skillVerification, "VerificationApproved");
    });
  });
});
