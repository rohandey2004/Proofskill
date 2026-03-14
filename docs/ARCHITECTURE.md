# Architecture & Workflow

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + Tailwind)              │
│  ├─ Developer Dashboard      ├─ Mentor Review Panel         │
│  ├─ Upload Project           ├─ Skill Verification          │
│  ├─ View Reputation          └─ Approve/Reject              │
│  └─ Search Developers                                        │
└──────────────────────┬──────────────────────────────────────┘
                       │ (Axios HTTP Requests)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│          Backend API (Node.js + Express)                     │
│  ├─ /api/auth          - Authentication                     │
│  ├─ /api/developers    - Developer profiles                 │
│  ├─ /api/projects      - Project management                 │
│  ├─ /api/verifications - Verification workflow              │
│  └─ /api/nft           - NFT metadata & leaderboard         │
└──────────────────────┬──────────────────────────────────────┘
                       │ (ethers.js)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│          Blockchain (Polygon / Mumbai)                       │
│  ├─ SkillVerification  - Verification logic                 │
│  ├─ SkillNFT           - ERC721 badges                      │
│  └─ ReputationScore    - Reputation tracking                │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
    ┌─────────────────────────────────────┐
    │  IPFS (Project file storage)         │
    └─────────────────────────────────────┘
```

## User Workflows

### Developer Workflow

1. **Connect Wallet**
   - User clicks "Connect Wallet"
   - MetaMask opens for authentication
   - Backend generates nonce
   - User signs nonce with wallet
   - Session established

2. **Upload Project**
   - Navigate to "Upload Project"
   - Fill project details (name, description, skills)
   - Upload ZIP file
   - File uploaded to IPFS
   - Project stored in backend database
   - Status: "pending"

3. **Request Verification**
   - Select project to verify
   - Choose skill to verify
   - Submit verification request
   - Request sent to blockchain
   - Mentors can see pending reviews

4. **View Results**
   - Monitor verification status
   - Once approved: NFT badge minted
   - Badge appears in dashboard
   - Reputation score updated

### Mentor Workflow

1. **Connect as Mentor**
   - Connect wallet
   - Select "Mentor" role in dashboard

2. **Review Projects**
   - View pending reviews in "Review Panel"
   - Click project to see details
   - Review project files from IPFS
   - View GitHub and demo links
   - Add review notes

3. **Approve or Reject**
   - Click "Approve & Sign"
   - Wallet signs transaction
   - Smart contract records approval
   - NFT badge minted automatically
   - Mentor reputation increases

4. **Track Activity**
   - View approval history
   - Monitor earnings (if applicable)
   - See rating from developers

### Recruiter Workflow

1. **Search Developers**
   - Navigate to "Find Developers"
   - Search by name or skills
   - Filter by skill tags
   - Filter by reputation level

2. **View Profiles**
   - Click on developer profile
   - See verified skills
   - View NFT badges
   - Check reputation score
   - See project showcase

3. **Connect with Developers**
   - Save developer profile
   - Send message
   - Review verification details

## Smart Contract Interactions

### Skill Verification Flow

```
Developer
    │
    ├─ requestVerification()
    │  └─ Emits VerificationRequested event
    │
    └─ Waits for mentor approval...
        
Mentor
    │
    ├─ Reviews project off-chain
    │
    └─ approveVerification()
       ├─ Records approval on blockchain
       ├─ Emits VerificationApproved event
       └─ Backend triggers NFT mint
       
Backend/SkillNFT
    │
    └─ mintBadge()
       ├─ Mints ERC721 token
       ├─ Stores badge metadata
       └─ Emits BadgeMinted event

ReputationScore
    │
    └─ Updates scores
       ├─ Developer: +50 points
       └─ Mentor: +25 points
```

## Data Flow Sequence

### Upload Project

```
User fills form
    │
    ▼
Frontend validates input
    │
    ▼
File uploaded to backend (formData)
    │
    ▼
Backend uploads to IPFS (Pinata)
    │
    ▼
IPFS returns hash
    │
    ▼
Project stored in DB with hash
    │
    ▼
Response sent to frontend
    │
    ▼
User sees success message
```

### Request Verification

```
Developer selects project & skill
    │
    ▼
Frontend calls requestVerification()
    │
    ▼
Smart contract creates verification record
    │
    ▼
Event emitted and indexed
    │
    ▼
Backend listens to events
    │
    ▼
Notification sent to mentors
    │
    ▼
Verification appears in mentor dashboard
```

### Approve Verification

```
Mentor signs transaction
    │
    ▼
Smart contract executes approveVerification()
    │
    ▼
Verification status → APPROVED
    │
    ▼
Backend observes contract event
    │
    ▼
Backend calls SkillNFT.mintBadge()
    │
    ▼
NFT minted to developer wallet
    │
    ▼
ReputationScore updated
    │
    ▼
Frontend updates UI in real-time
```

## Technology Stack Details

### Frontend
- **React 18** - UI components
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **ethers.js** - Blockchain interactions
- **Zustand** - State management
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Axios** - API calls

### Backend
- **Express.js** - REST API framework
- **Node.js** - Runtime
- **ethers.js** - Contract interactions
- **pg** - PostgreSQL driver
- **multer** - File uploads
- **Pinata SDK** - IPFS integration
- **jsonwebtoken** - Session management

### Blockchain
- **Solidity ^0.8.19** - Smart contracts
- **OpenZeppelin** - Safe contract standards
- **Hardhat** - Development framework
- **Polygon** - Network (mainnet)
- **Mumbai** - Testnet

### Storage
- **IPFS (Pinata)** - Decentralized file storage
- **PostgreSQL** - Metadata & user data

## Environment Configuration

### Development
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- Network: Polygon Mumbai (testnet)
- Storage: Local IPFS (or Pinata testnet key)

### Production
- Frontend: CDN/Vercel
- Backend: Cloud server
- Network: Polygon mainnet
- Storage: Pinata mainnet

## Security Considerations

1. **Wallet Authentication** - No passwords, signature-based auth
2. **Smart Contract Audits** - Contracts reviewed for vulnerabilities
3. **Rate Limiting** - API endpoints rate-limited
4. **File Validation** - Uploaded files scanned
5. **HTTPS Only** - All connections encrypted
6. **Access Control** - Role-based permissions
