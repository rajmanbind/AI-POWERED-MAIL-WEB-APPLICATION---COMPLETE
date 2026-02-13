'use client'

import { useState, useEffect } from 'react'
import { useEmailStore } from '@/lib/store'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Search, Filter, X, Loader2 } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Label } from './ui/label'

export function EmailHeader() {
  const { searchQuery, setSearchQuery, filters, setFilters, resetFilters, isLoading } = useEmailStore()
  
  const [sender, setSender] = useState(filters.sender || '')
  const [dateFrom, setDateFrom] = useState(filters.dateFrom || '')
  const [dateTo, setDateTo] = useState(filters.dateTo || '')
  const [keyword, setKeyword] = useState(filters.keyword || '')
  const [readStatus, setReadStatus] = useState<string>(
    filters.isRead === undefined ? 'all' : filters.isRead ? 'read' : 'unread'
  )
  
  // Sync local state with store filters (for AI-applied filters)
  useEffect(() => {
    setSender(filters.sender || '')
    setDateFrom(filters.dateFrom || '')
    setDateTo(filters.dateTo || '')
    setKeyword(filters.keyword || '')
    setReadStatus(
      filters.isRead === undefined ? 'all' : filters.isRead ? 'read' : 'unread'
    )
  }, [filters])
  
  const activeFiltersCount = Object.keys(filters).length
  
  const applyFilters = () => {
    setFilters({
      sender: sender || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      keyword: keyword || undefined,
      isRead: readStatus === 'all' ? undefined : readStatus === 'read',
    })
  }
  
  const clearFilters = () => {
    setSender('')
    setDateFrom('')
    setDateTo('')
    setKeyword('')
    setReadStatus('all')
    resetFilters()
  }
  
  return (
    <div className="border-b p-4 bg-background fixed md:relative top-0 left-0 right-0 z-20">
      <div className="flex items-center gap-2 pl-14 md:pl-0">
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
            ) : (
              <Search className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
          <Input
            placeholder="Search emails..."
            className="pl-10 text-sm md:text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="relative shrink-0">
              <Filter className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Filters</h3>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear all
                  </Button>
                )}
              </div>
              
              <div>
                <Label>Sender</Label>
                <Input
                  placeholder="email@example.com"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                />
              </div>
              
              <div>
                <Label>Keyword</Label>
                <Input
                  placeholder="Search in subject/body"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
              
              <div>
                <Label>Status</Label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={readStatus}
                  onChange={(e) => setReadStatus(e.target.value)}
                >
                  <option value="all">All emails</option>
                  <option value="unread">Unread only</option>
                  <option value="read">Read only</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>From Date</Label>
                  <Input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                  />
                </div>
                <div>
                  <Label>To Date</Label>
                  <Input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                  />
                </div>
              </div>
              
              <Button className="w-full" onClick={applyFilters}>
                Apply Filters
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
