# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

### Get Nonce
```
GET /auth/nonce/:address
```

Get a nonce for signing to authenticate with the application.

**Response:**
```json
{
  "nonce": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Verify Signature
```
POST /auth/verify
```

Verify wallet signature to authenticate.

**Body:**
```json
{
  "address": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
  "signature": "0x...",
  "nonce": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response:**
```json
{
  "success": true,
  "address": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
  "user": {
    "address": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
    "createdAt": "2024-03-14T10:00:00Z",
    "lastLogin": "2024-03-14T10:00:00Z"
  }
}
```

## Developers

### Get Developer Profile
```
GET /developers/:address
```

Get a developer's profile information.

**Response:**
```json
{
  "address": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
  "name": "Alex Johnson",
  "bio": "Full-stack Web3 developer",
  "reputationScore": 850,
  "joinDate": "2024-01-15",
  "skills": ["React", "Solidity", "Web3", "Node.js"],
  "projects": 12,
  "verifications": 8
}
```

### Update Developer Profile
```
PUT /developers/:address
```

Update developer profile information.

**Body:**
```json
{
  "name": "Alex Johnson",
  "bio": "Updated bio",
  "skills": ["React", "Solidity"]
}
```

### Search Developers
```
GET /developers/search?q=react
```

Search developers by name, address, or skills.

### Get Developer Skills
```
GET /developers/:address/skills
```

Get verified skills for a developer.

### Get Reputation Score
```
GET /developers/:address/reputation
```

Get reputation score for a developer.

## Projects

### Upload Project
```
POST /projects/upload
```

Upload a new project for skill verification.

**Form Data:**
- `name` (string) - Project name
- `description` (string) - Project description
- `skills` (string) - Comma-separated skills used
- `github` (string) - GitHub repository link
- `demo` (string) - Live demo URL
- `file` (file) - ZIP file with project code

**Response:**
```json
{
  "id": "abc123",
  "developer": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
  "name": "Web3 DApp",
  "description": "...",
  "skills": ["React", "Solidity"],
  "status": "pending",
  "submittedDate": "2024-03-14",
  "ipfsHash": "QmVeryLongHashHere..."
}
```

### Get Developer's Projects
```
GET /projects/developer/:address
```

Get all projects from a specific developer.

### Get Project Details
```
GET /projects/:id
```

Get detailed information about a specific project.

### List All Projects
```
GET /projects
```

Get a list of all projects in the system.

## Verifications

### Request Verification
```
POST /verifications/request
```

Request skill verification for a project.

**Body:**
```json
{
  "developer": "0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1",
  "skill": "React",
  "projectId": "abc123",
  "description": "Optional description"
}
```

### Get Pending Reviews
```
GET /verifications/pending
```

Get all pending verifications awaiting mentor review.

### Approve Verification
```
POST /verifications/:id/approve
```

Approve a skill verification as a mentor.

**Body:**
```json
{
  "signature": "0x...",
  "mentor": "0x..."
}
```

### Get Verifications by Developer
```
GET /verifications/developer/:address
```

Get all verifications for a specific developer.

## NFTs

### Get User NFTs
```
GET /nft/user/:address
```

Get all NFT skill badges owned by a user.

**Response:**
```json
[
  {
    "tokenId": "1",
    "skill": "React",
    "level": "Advanced",
    "minted": "2024-02-01",
    "ipfsMetadata": "QmReactNFT...",
    "image": "https://..."
  }
]
```

### Get NFT Metadata
```
GET /nft/:tokenId/metadata
```

Get metadata for a specific NFT badge.

### Get Leaderboard
```
GET /nft/leaderboard?limit=10
```

Get the leaderboard of top developers by NFT count.

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request parameters"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |
