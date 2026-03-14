const hre = require("hardhat");

async function main() {
  console.log("Deploying ProofSkill smart contracts...");

  // Deploy SkillVerification
  const SkillVerification = await hre.ethers.getContractFactory("SkillVerification");
  const skillVerification = await SkillVerification.deploy();
  await skillVerification.deployed();
  console.log("SkillVerification deployed to:", skillVerification.address);

  // Deploy SkillNFT
  const SkillNFT = await hre.ethers.getContractFactory("SkillNFT");
  const skillNFT = await SkillNFT.deploy();
  await skillNFT.deployed();
  console.log("SkillNFT deployed to:", skillNFT.address);

  // Deploy ReputationScore
  const ReputationScore = await hre.ethers.getContractFactory("ReputationScore");
  const reputationScore = await ReputationScore.deploy();
  await reputationScore.deployed();
  console.log("ReputationScore deployed to:", reputationScore.address);

  // Save deployment addresses
  const deploymentAddresses = {
    skillVerification: skillVerification.address,
    skillNFT: skillNFT.address,
    reputationScore: reputationScore.address,
    network: hre.network.name,
    timestamp: new Date().toISOString()
  };

  const fs = require("fs");
  fs.writeFileSync(
    "deployment-addresses.json",
    JSON.stringify(deploymentAddresses, null, 2)
  );

  console.log("\nDeployment addresses saved to deployment-addresses.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
