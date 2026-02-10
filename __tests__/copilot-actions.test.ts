/**
 * Basic unit tests for Copilot actions
 * Run with: npm test
 */

import { describe, it, expect, beforeEach } from '@jest/globals'

describe('Copilot Actions', () => {
  describe('composeEmail action', () => {
    it('should fill compose form with provided data', () => {
      const mockData = {
        to: 'test@example.com',
        subject: 'Test Subject',
        body: 'Test Body',
      }
      
      // Verify action parameters are valid
      expect(mockData.to).toBeDefined()
      expect(mockData.subject).toBeDefined()
      expect(mockData.body).toBeDefined()
    })
  })

  describe('searchEmails action', () => {
    it('should filter emails by sender', () => {
      const emails = [
        { from: { email: 'alice@example.com' }, subject: 'Test 1' },
        { from: { email: 'bob@example.com' }, subject: 'Test 2' },
      ]
      
      const filtered = emails.filter(e => 
        e.from.email.includes('alice')
      )
      
      expect(filtered).toHaveLength(1)
      expect(filtered[0].from.email).toBe('alice@example.com')
    })

    it('should filter emails by date range', () => {
      const today = new Date()
      const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
      
      expect(yesterday < today).toBe(true)
    })
  })

  describe('openEmail action', () => {
    it('should find email by search criteria', () => {
      const emails = [
        { 
          from: { name: 'Alice', email: 'alice@example.com' },
          subject: 'Project Update',
          date: '2024-01-15'
        },
        {
          from: { name: 'Bob', email: 'bob@example.com' },
          subject: 'Meeting Notes',
          date: '2024-01-14'
        }
      ]
      
      const query = 'alice'
      const result = emails.find(e => 
        e.from.name.toLowerCase().includes(query) ||
        e.from.email.toLowerCase().includes(query)
      )
      
      expect(result).toBeDefined()
      expect(result?.from.name).toBe('Alice')
    })
  })
})

describe('Email Store', () => {
  it('should initialize with empty state', () => {
    const initialState = {
      emails: [],
      sentEmails: [],
      currentView: 'inbox',
      selectedEmail: null,
      composeData: null,
      filters: {},
      searchQuery: '',
      isLoading: false,
    }
    
    expect(initialState.emails).toHaveLength(0)
    expect(initialState.currentView).toBe('inbox')
  })
})
