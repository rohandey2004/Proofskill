# Smart Contracts Documentation

## Overview

ProofSkill uses three main smart contracts deployed on Polygon blockchain:

1. **SkillVerification** - Manages skill verification requests and approvals
2. **SkillNFT** - ERC721 NFT contract for skill badges
3. **ReputationScore** - Tracks developer reputation scores

## SkillVerification Contract

### State

- `verifications` - Mapping of verification ID to Verification struct
- `developerVerifications` - Maps developer address to array of their verification IDs
- `mentorReviews` - Maps mentor address to array of verification IDs they reviewed
- `verificationCounter` - Counter for generating unique verification IDs

### Structures

```solidity
struct Verification {
    address developer;
    string skillName;
    string projectHash;
    address mentor;
    VerificationStatus status;  // Pending, Approved, Rejected
    uint256 timestamp;
    string mentorSignature;
}
```

### Functions

#### requestVerification
```solidity
function requestVerification(
    string memory _skillName,
    string memory _projectHash
) external
```

Request verification for a skill. Emits `VerificationRequested` event.

**Parameters:**
- `_skillName` - Name of the skill to verify (e.g., "React")
- `_projectHash` - IPFS hash of the project files

**Events:**
```solidity
event VerificationRequested(
    uint256 indexed verificationId,
    address indexed developer,
    string skillName,
    string projectHash
);
```

#### approveVerification
```solidity
function approveVerification(
    uint256 _verificationId,
    string memory _signature
) external nonReentrant
```

Approve a pending verification as a mentor.

**Parameters:**
- `_verificationId` - ID of the verification to approve
- `_signature` - Mentor's digital signature

**Events:**
```solidity
event VerificationApproved(
    uint256 indexed verificationId,
    address indexed mentor,
    string skillName
);
```

#### rejectVerification
```solidity
function rejectVerification(uint256 _verificationId) external
```

Reject a pending verification.

**Events:**
```solidity
event VerificationRejected(
    uint256 indexed verificationId,
    address indexed mentor
);
```

#### getVerification
```solidity
function getVerification(uint256 _verificationId)
    external
    view
    returns (Verification memory)
```

Get full details of a verification.

#### getDeveloperVerifications
```solidity
function getDeveloperVerifications(address _developer)
    external
    view
    returns (uint256[] memory)
```

Get all verification IDs for a developer.

#### getMentorReviews
```solidity
function getMentorReviews(address _mentor)
    external
    view
    returns (uint256[] memory)
```

Get all verification IDs reviewed by a mentor.

---

## SkillNFT Contract

ERC721 token contract for minting skill verification badges as NFTs.

### State

- `badges` - Mapping of token ID to SkillBadge struct
- `userBadges` - Maps user address to array of their badge token IDs
- `_tokenIdCounter` - Counter for generating unique token IDs

### Structures

```solidity
struct SkillBadge {
    string skillName;
    string level;
    uint256 issuedAt;
    address issuer;
    string metadataURI;
}
```

### Functions

#### mintBadge
```solidity
function mintBadge(
    address _to,
    string memory _skillName,
    string memory _level,
    string memory _metadataURI
) external onlyOwner returns (uint256)
```

Mint a new skill badge NFT.

**Parameters:**
- `_to` - Recipient wallet address
- `_skillName` - Name of the verified skill
- `_level` - Skill level (Beginner, Intermediate, Advanced)
- `_metadataURI` - IPFS URI to badge metadata

**Returns:** Token ID of the minted NFT

**Events:**
```solidity
event BadgeMinted(
    uint256 indexed tokenId,
    address indexed recipient,
    string skillName,
    string level
);
```

#### getBadge
```solidity
function getBadge(uint256 _tokenId)
    external
    view
    returns (SkillBadge memory)
```

Get badge details for a token.

#### getUserBadges
```solidity
function getUserBadges(address _user)
    external
    view
    returns (uint256[] memory)
```

Get all badge token IDs owned by a user.

#### tokenURI
```solidity
function tokenURI(uint256 tokenId)
    public
    view
    override
    returns (string memory)
```

Get the metadata URI for a badge (ERC721 standard).

---

## ReputationScore Contract

Manages developer reputation scores and verification statistics.

### Constants

```solidity
uint256 public constant INITIAL_SCORE = 100;
uint256 public constant APPROVAL_REWARD = 50;
uint256 public constant REJECTION_PENALTY = 25;
```

### State

- `scores` - Mapping of user address to reputation score
- `verificationCount` - Mapping of user address to number of verifications

### Functions

#### getScore
```solidity
function getScore(address _user) external view returns (uint256)
```

Get reputation score for a user. Returns INITIAL_SCORE (100) if no score recorded.

#### addScore
```solidity
function addScore(address _user, uint256 _amount) external onlyOwner
```

Add score points to a user (called on verification approval).

**Events:**
```solidity
event ScoreUpdated(address indexed user, uint256 newScore);
event VerificationRecorded(address indexed user, uint256 totalVerifications);
```

#### subtractScore
```solidity
function subtractScore(address _user, uint256 _amount) external onlyOwner
```

Subtract score points from a user (called on rejection).

#### getVerificationCount
```solidity
function getVerificationCount(address _user)
    external
    view
    returns (uint256)
```

Get the number of verifications for a user.

---

## Deployment

### Prerequisites

```bash
npm install -g hardhat
npm install
```

### Compile Contracts

```bash
npx hardhat compile
```

### Deploy to Polygon

```bash
npx hardhat run scripts/deploy.js --network polygon
```

### Deploy to Mumbai Testnet

```bash
npx hardhat run scripts/deploy.js --network polygonMumbai
```

### Environment Variables

Create `.env` file:

```
POLYGON_RPC_URL=https://polygon-rpc.com
PRIVATE_KEY=0x...
POLYGONSCAN_API_KEY=...
```

## Testing

```bash
npx hardhat test
```

## Verification on PolygonScan

```bash
npx hardhat verify --network polygon <CONTRACT_ADDRESS> [CONSTRUCTOR_ARGS]
```

## Integration with Backend

After deployment, update the contract addresses in:
- `backend/.env` - Set `SKILL_VERIFICATION_ADDRESS`, `SKILL_NFT_ADDRESS`, `REPUTATION_ADDRESS`
- `frontend/.env` - Same addresses for frontend contract interactions
