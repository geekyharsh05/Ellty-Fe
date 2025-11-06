'use client';

import { useState } from 'react';
import InputWithCheckbox from './input-with-checkbox';
import Button from './button';

interface PageItem {
  id: string;
  label: string;
  checked: boolean;
}

interface PageSelectorProps {
  title?: string;
  pages?: PageItem[];
  onDone?: (selectedPages: PageItem[]) => void;
  className?: string;
}

export default function PageSelector({
  title = 'All pages',
  pages: initialPages,
  onDone,
  className = '',
}: PageSelectorProps) {
  const defaultPages: PageItem[] = initialPages || [
    { id: '1', label: 'All pages', checked: false },
    { id: '2', label: 'Page 1', checked: false },
    { id: '3', label: 'Page 2', checked: false },
    { id: '4', label: 'Page 3', checked: false },
    { id: '5', label: 'Page 4', checked: false },
    { id: '6', label: 'Page 5', checked: false },
    { id: '7', label: 'Page 6', checked: false },
  ];

  const [pages, setPages] = useState<PageItem[]>(defaultPages);

  const handleCheckboxChange = (id: string, checked: boolean) => {
    // If "All pages" (first item) is toggled
    if (id === '1') {
      setPages((prev) =>
        prev.map((page) => ({ ...page, checked }))
      );
    } else {
      setPages((prev) => {
        const updated = prev.map((page) =>
          page.id === id ? { ...page, checked } : page
        );
        
        // Check if all individual pages are checked
        const allIndividualPagesChecked = updated.slice(1).every(page => page.checked);
        
        // Update "All pages" checkbox accordingly
        return updated.map((page, index) => 
          index === 0 ? { ...page, checked: allIndividualPagesChecked } : page
        );
      });
    }
  };

  const handleValueChange = (id: string, value: string) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === id ? { ...page, label: value } : page
      )
    );
  };

  const handleDone = () => {
    const selectedPages = pages.filter((page) => page.checked);
    const individualPages = selectedPages.filter((page) => page.id !== '1');
    
    if (individualPages.length === 0) {
      alert('No page selected');
    } else {
      alert(`Selected ${individualPages.length} page(s): ${individualPages.map(p => p.label).join(', ')}`);
    }
    
    onDone?.(selectedPages);
  };

  return (
    <div className={`bg-white rounded-md shadow-lg p-6 w-[370px] h-326px ${className}`}>
      <div className="space-y-3">
        <div>
          <InputWithCheckbox
            value={pages[0].label}
            checked={pages[0].checked}
            onChange={(value) => handleValueChange(pages[0].id, value)}
            onCheckedChange={(checked) => handleCheckboxChange(pages[0].id, checked)}
          />
          <div className="border-b border-gray-200 mt-3" />
        </div>

        {/* Scrollable individual pages */}
        <div className="max-h-[280px] overflow-y-auto scrollbar-hide space-y-3">
          {pages.slice(1).map((page) => (
            <InputWithCheckbox
              key={page.id}
              value={page.label}
              checked={page.checked}
              onChange={(value) => handleValueChange(page.id, value)}
              onCheckedChange={(checked) => handleCheckboxChange(page.id, checked)}
            />
          ))}
        </div>
      </div>

      <div className="border-b border-gray-200 mb-6" />

      <Button
        variant="primary"
        onClick={handleDone}
        className="w-full"
      >
        Done
      </Button>
    </div>
  );
}
