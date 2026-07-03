const { NextResponse } = require('next/server');
const { ethers } = require('ethers');
const contractAddress = '0x829899D209cAdD17fE726EF6a79C074472629413';
const RpcUrl = 'https://ethereum-sepolia-rpc.publicnode.com';

// Application Binary Interface of an NFT listing contract
const Abi = [
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'listingId',
        type: 'uint256',
      },
    ],
    name: 'getListing',
    outputs: [
      {
        components: [
          {
            internalType: 'address',
            name: 'nftContract',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'seller',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'price',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'tokenId',
            type: 'uint256',
          },
          {
            internalType: 'bool',
            name: 'active',
            type: 'bool',
          },
          {
            internalType: 'bool',
            name: 'auction',
            type: 'bool',
          },
          {
            internalType: 'uint256',
            name: 'auctionEndTime',
            type: 'uint256',
          },
        ],
        internalType: 'struct BluxeStorage.Listing',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
];

export async function GET() {
  const provider = new ethers.JsonRpcProvider(RpcUrl);

  // create contract instance
  const contract = new ethers.Contract(contractAddress, Abi, provider);

  try {
    // call the getter function to get the Data
    const listing = await contract.getListing(1);
    const serializedListing = {
      nftContract: listing.nftContract,
      seller: listing.seller,
      price: listing.price.toString(),
      tokenId: listing.tokenId.toString(),
      active: listing.active,
      auction: listing.auction,
      auctionEndTime: listing.auctionEndTime.toString(),
    };

    return NextResponse.json({ listing: serializedListing });
  } catch (error) {
    console.error('Contract API error:', error);
    return NextResponse.json({ error: 'Failed to fetch contract info' }, { status: 400 });
  }
}
