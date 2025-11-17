// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title PULSEGToken
 * @dev Governance token for Polypulse Market
 * Used for protocol voting and governance
 */
contract PULSEGToken is ERC20, ERC20Burnable, ERC20Votes, Ownable {
    // Maximum supply: 100 million tokens
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10**18;

    constructor(address initialOwner)
        ERC20("Polypulse Governance", "PULSEG")
        ERC20Permit("Polypulse Governance")
        Ownable(initialOwner)
    {
        // Mint initial supply to owner
        _mint(initialOwner, 10_000_000 * 10**18); // 10M initial supply
    }

    /**
     * @dev Mint new governance tokens (only owner)
     * @param to Address to mint tokens to
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Would exceed max supply");
        _mint(to, amount);
    }

    // The following functions are overrides required by Solidity.

    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Votes)
    {
        super._update(from, to, value);
    }

    function nonces(address owner)
        public
        view
        override(ERC20Permit, Nonces)
        returns (uint256)
    {
        return super.nonces(owner);
    }
}
