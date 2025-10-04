import React, { useState } from 'react';
import { ExternalLink, FileText, Calendar } from 'lucide-react';
import ChecklistItem from '../UI/ChecklistItem';
import ProgressTracker from '../UI/ProgressTracker';
import Card from '../UI/Card';
import { DocumentTask } from '../../types';

const mockDocuments: DocumentTask[] = [
  {
    id: '1',
    userId: '1',
    documentType: 'Social Security Number',
    status: 'completed',
    priority: 1,
    estimatedDays: 5,
    prerequisiteDocuments: [],
    applicationUrl: 'https://www.ssa.gov/number-card/',
    requiredItems: ['Passport', 'I-94', 'Employment Authorization'],
    notes: 'Must apply within 30 days of arrival',
    completedAt: '2024-02-20',
    dueDate: '2024-02-25',
  },
  {
    id: '2',
    userId: '1',
    documentType: 'Bank Account',
    status: 'completed',
    priority: 2,
    estimatedDays: 1,
    prerequisiteDocuments: ['Social Security Number'],
    applicationUrl: 'https://www.chase.com/checking',
    requiredItems: ['SSN', 'Passport', 'Proof of Address'],
    notes: 'Choose immigrant-friendly banks',
    completedAt: '2024-02-22',
    dueDate: '2024-02-27',
  },
  {
    id: '3',
    userId: '1',
    documentType: 'Driver\'s License',
    status: 'in-progress',
    priority: 3,
    estimatedDays: 14,
    prerequisiteDocuments: ['SSN', 'Proof of Address'],
    applicationUrl: 'https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/',
    requiredItems: ['SSN', 'Proof of Address', 'Passport', 'I-94'],
    notes: 'Schedule written and driving test',
    dueDate: '2024-03-15',
  },
  {
    id: '4',
    userId: '1',
    documentType: 'Credit Card Application',
    status: 'pending',
    priority: 4,
    estimatedDays: 7,
    prerequisiteDocuments: ['Bank Account', 'SSN'],
    applicationUrl: 'https://creditcards.chase.com/a1/cards/freedom',
    requiredItems: ['SSN', 'Employment Verification', 'Bank Statements'],
    notes: 'Start with secured cards if needed',
    dueDate: '2024-03-20',
  },
];

export default function DocumentTimeline() {
  const [selectedDocument, setSelectedDocument] = useState<DocumentTask | null>(null);

  const completedCount = mockDocuments.filter(doc => doc.status === 'completed').length;
  const totalCount = mockDocuments.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  const steps = mockDocuments.map(doc => ({
    id: doc.id,
    title: doc.documentType.split(' ')[0], // Shortened for display
    status: doc.status,
  }));

  return (
    <div className="space-y-lg">
      {/* Progress Overview */}
      <Card className="p-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-lg lg:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-text">Document Timeline</h2>
            <p className="text-sm text-text-muted mt-1">
              {completedCount} of {totalCount} documents completed
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-lg sm:space-y-0 sm:space-x-xl">
            <ProgressTracker steps={steps} />
            <ProgressTracker variant="circular" percentage={progressPercentage} />
          </div>
        </div>
      </Card>

      {/* Document List */}
      <div className="space-y-md">
        {mockDocuments.map((document) => (
          <ChecklistItem
            key={document.id}
            title={document.documentType}
            description={document.notes}
            status={document.status}
            dueDate={document.dueDate}
            estimatedDays={document.estimatedDays}
            onClick={() => setSelectedDocument(document)}
          />
        ))}
      </div>

      {/* Document Detail Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-black bg-opacity-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-lg">
              <div className="flex items-center justify-between mb-lg">
                <h3 className="text-xl font-semibold text-text">
                  {selectedDocument.documentType}
                </h3>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="text-text-muted hover:text-text"
                >
                  ×
                </button>
              </div>

              <div className="space-y-lg">
                <div>
                  <h4 className="font-medium text-text mb-sm">Required Items</h4>
                  <ul className="space-y-xs">
                    {selectedDocument.requiredItems.map((item, index) => (
                      <li key={index} className="flex items-center text-sm text-text-muted">
                        <FileText className="w-4 h-4 mr-sm" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedDocument.prerequisiteDocuments.length > 0 && (
                  <div>
                    <h4 className="font-medium text-text mb-sm">Prerequisites</h4>
                    <ul className="space-y-xs">
                      {selectedDocument.prerequisiteDocuments.map((prereq, index) => (
                        <li key={index} className="text-sm text-text-muted">
                          • {prereq}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center text-sm text-text-muted">
                  <Calendar className="w-4 h-4 mr-sm" />
                  Estimated completion: {selectedDocument.estimatedDays} days
                </div>

                <div className="pt-lg border-t border-border">
                  <a
                    href={selectedDocument.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center"
                  >
                    Start Application
                    <ExternalLink className="w-4 h-4 ml-sm" />
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}