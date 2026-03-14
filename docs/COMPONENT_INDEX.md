# ProofSkill Component & Function Index

## Frontend Components

### Pages
| Component | Path | Purpose |
|-----------|------|---------|
| Home | `pages/Home.jsx` | Landing page with features and CTA |
| Dashboard | `pages/Dashboard.jsx` | Main dashboard (Developer/Mentor/Recruiter views) |
| DeveloperProfile | `pages/DeveloperProfile.jsx` | Individual developer profile page |
| Projects | `pages/Projects.jsx` | List of developer's projects |
| UploadProject | `pages/UploadProject.jsx` | Project upload form |
| MentorReview | `pages/MentorReview.jsx` | Mentor project review panel |
| SearchDevelopers | `pages/SearchDevelopers.jsx` | Developer search & filter interface |

### Components
| Component | Path | Props | Purpose |
|-----------|------|-------|---------|
| Navbar | `components/Navbar.jsx` | - | Navigation bar with wallet connect |
| Footer | `components/Footer.jsx` | - | Footer with links and info |
| SkillBadge | `components/SkillBadge.jsx` | skill, level, verificationCount | Display skill badge with stars |
| ProjectCard | `components/ProjectCard.jsx` | project, onViewDetails | Project summary card |
| DeveloperCard | `components/DeveloperCard.jsx` | developer, onViewProfile | Developer profile card |
| ReputationGraph | `components/ReputationGraph.jsx` | data | Charts for reputation & skills |

## Store (Zustand)

### Auth Store
```javascript
useAuthStore()
├── account            // Current wallet address
├── provider           // ethers.js provider
├── signer             // ethers.js signer
├── isConnected        // Boolean connection status
├── userRole           // 'developer', 'mentor', 'recruiter'
├── connect()          // Connect wallet
├── disconnect()       // Disconnect wallet
├── setUserRole()      // Set user role
└── formatAddress()    // Format address to short form
```

### Data Store
```javascript
useDeveloperStore()
├── developers         // Array of developers
├── setDevelopers()    // Set developers list
├── addDeveloper()     // Add single developer
└── ...

useProjectStore()
├── projects          // Array of projects
├── setProjects()     // Set projects list
├── addProject()      // Add single project
└── ...

useVerificationStore()
├── verifications     // Array of verifications
├── pendingReviews    // Pending reviews
├── setPendingReviews() // Set pending reviews
└── ...
```

## Utilities

### API (`utils/api.js`)
```javascript
authAPI
├── getNonce()         // Get nonce for signing
└── verifySignature()  // Verify wallet signature

developerAPI
├── getProfile()       // Get developer profile
├── updateProfile()    // Update profile
├── searchDevelopers() // Search developers
├── getDeveloperSkills() // Get skills
└── getReputationScore() // Get reputation

projectAPI
├── uploadProject()    // Upload new project
├── getProjects()      // Get projects by developer
├── getProjectDetails() // Get single project
└── listAllProjects()  // Get all projects

verificationAPI
├── requestVerification() // Request skill verification
├── getPendingReviews()  // Get pending reviews
├── approveVerification() // Approve verification
└── getVerifications()   // Get developer verifications

nftAPI
├── getUserNFTs()      // Get user NFTs
└── getNFTMetadata()   // Get NFT metadata
```

### Web3 (`utils/web3.js`)
```javascript
SKILL_VERIFICATION_ABI    // Contract ABI
SKILL_NFT_ABI             // NFT contract ABI
REPUTATION_ABI            // Reputation contract ABI
CONTRACTS                 // Contract addresses
POLYGON_CONFIG            // Polygon network config
switchToPolygon()         // Switch to Polygon
getContractInstance()     // Create contract instance
```

## Backend Routes

### Authentication (`routes/auth.js`)
```
GET  /auth/nonce/:address         - Get nonce for signing
POST /auth/verify                  - Verify signature
```

### Developers (`routes/developers.js`)
```
GET  /developers/:address          - Get developer profile
PUT  /developers/:address          - Update profile
GET  /developers/search            - Search developers
GET  /developers/:address/skills   - Get developer skills
GET  /developers/:address/reputation - Get reputation score
```

### Projects (`routes/projects.js`)
```
POST /projects/upload              - Upload new project
GET  /projects/developer/:address  - Get developer's projects
GET  /projects/:id                 - Get project details
GET  /projects                     - List all projects
```

### Verifications (`routes/verifications.js`)
```
POST /verifications/request        - Request verification
GET  /verifications/pending        - Get pending reviews
POST /verifications/:id/approve    - Approve verification
GET  /verifications/developer/:address - Get developer verifications
```

### NFT (`routes/nft.js`)
```
GET  /nft/user/:address            - Get user NFTs
GET  /nft/:tokenId/metadata        - Get NFT metadata
GET  /nft/leaderboard              - Get leaderboard
```

## Smart Contracts

### SkillVerification.sol
```solidity
States:
├── verifications       // Mapping of ID to Verification
├── developerVerifications // Dev → Verification IDs
├── mentorReviews       // Mentor → Review IDs
└── verificationCounter // ID counter

Functions:
├── requestVerification() // Developer requests verification
├── approveVerification() // Mentor approves
├── rejectVerification()  // Mentor rejects
├── getVerification()     // Get verification details
├── getDeveloperVerifications() // Get dev verifications
└── getMentorReviews()   // Get mentor reviews

Events:
├── VerificationRequested
├── VerificationApproved
└── VerificationRejected
```

### SkillNFT.sol (ERC721)
```solidity
States:
├── badges              // Mapping of tokenId → SkillBadge
├── userBadges          // User → tokenIds
└── _tokenIdCounter     // Token counter

Functions:
├── mintBadge()         // Mint NFT badge
├── getBadge()          // Get badge details
├── getUserBadges()     // Get user's badges
└── tokenURI()          // Get metadata URI

Events:
└── BadgeMinted
```

### ReputationScore.sol
```solidity
Constants:
├── INITIAL_SCORE = 100
├── APPROVAL_REWARD = 50
└── REJECTION_PENALTY = 25

States:
├── scores              // User → reputation score
└── verificationCount   // User → verification count

Functions:
├── getScore()          // Get user score
├── addScore()          // Add score points
├── subtractScore()     // Subtract score points
├── getLeaderboard()    // Get top users
└── getVerificationCount() // Get verification count

Events:
├── ScoreUpdated
└── VerificationRecorded
```

## Data Structures

### Frontend
```javascript
// Developer
{
  address,
  name,
  bio,
  reputationScore,
  joinDate,
  skills: [],
  projects,
  verifications,
  avatar
}

// Project
{
  id,
  developer,
  name,
  description,
  skills: [],
  status,
  submittedDate,
  ipfsHash,
  github,
  demo
}

// Verification
{
  id,
  developer,
  skill,
  projectId,
  description,
  status,
  requestedAt,
  mentor,
  mentorSignature,
  approvedAt
}

// NFT Badge
{
  tokenId,
  skill,
  level,
  minted,
  ipfsMetadata,
  image
}
```

### Smart Contracts
```solidity
// Verification
struct Verification {
  address developer;
  string skillName;
  string projectHash;
  address mentor;
  VerificationStatus status;
  uint256 timestamp;
  string mentorSignature;
}

// SkillBadge
struct SkillBadge {
  string skillName;
  string level;
  uint256 issuedAt;
  address issuer;
  string metadataURI;
}
```

## API Response Formats

### Success Response
```json
{
  "success": true,
  "data": { /* result */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "error": "Error message",
  "status": 400,
  "code": "ERROR_CODE"
}
```

## Key Flows

### Authentication Flow
```
1. User clicks Connect Wallet
2. Frontend calls authAPI.getNonce(address)
3. User signs nonce with MetaMask
4. Frontend calls authAPI.verifySignature(address, signature, nonce)
5. Backend verifies signature
6. Session established
```

### Project Upload Flow
```
1. Developer fills upload form
2. File validated on frontend
3. FormData sent to backend
4. Backend uploads to IPFS
5. IPFS hash stored with project
6. Response confirms upload
```

### Skill Verification Flow
```
1. Developer requests verification
2. requestVerification() called on smart contract
3. VerificationRequested event emitted
4. Backend listens and notifies mentors
5. Mentor reviews project
6. approveVerification() called
7. VerificationApproved event emitted
8. Backend calls mintBadge()
9. NFT minted to developer
10. ReputationScore updated
```

## Testing Utilities

### Test Addresses
```
Developer: 0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1
Mentor: 0x8ba1f109551bD432803012645Ac136ddd64DBA72
```

### Sample Data
- Projects: `backend/src/routes/projects.js`
- Developers: `backend/src/routes/developers.js`
- NFTs: `backend/src/routes/nft.js`

## File Naming Conventions

### Components
- `.jsx` extension
- PascalCase (MyComponent.jsx)
- One component per file

### Utilities
- `.js` extension
- camelCase (myUtility.js)
- Grouped by functionality

### Smart Contracts
- `.sol` extension
- PascalCase (MyContract.sol)
- One contract per file

### Tests
- `.test.js` or `.spec.js`
- Match component name (MyComponent.test.js)

## Import Patterns

### Frontend
```javascript
// From store
import { useAuthStore } from '@/store/authStore'

// From utils
import { developerAPI } from '@/utils/api'
import { CONTRACTS } from '@/utils/web3'

// From components
import Navbar from '@/components/Navbar'
```

### Backend
```javascript
// Routes
import authRoutes from './routes/auth.js'

// Utils
import { verifySignature } from './utils/verify.js'
```

This index provides a complete reference to all components, functions, and data structures in ProofSkill!
