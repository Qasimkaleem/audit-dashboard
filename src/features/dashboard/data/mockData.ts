import { LayoutDashboard, Layers, CheckSquare, FileText, BarChart2, Users } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { label: 'Perspectives', icon: Layers, href: '/perspectives' },
  { label: 'Tasks', icon: CheckSquare, href: '/tasks' },
  { label: 'Documents', icon: FileText, href: '/documents' },
  { label: 'Reports', icon: BarChart2, href: '/reports' },
  { label: 'Users & Roles', icon: Users, href: '/users' },
];

export const TIMELINE_PHASES = [
  { id: '1', label: 'Kickoff Workshop', date: 'Mar 17', status: 'completed' },
  { id: '2', label: 'Data Collection', date: 'March 18', status: 'completed' },
  { id: '3', label: 'Initial Phase', date: 'May 8', status: 'completed' },
  { id: '4', label: 'Verification', date: 'May 9-July 12', status: 'current' },
  { id: '5', label: 'Completion Reviews', date: 'July 13', status: 'upcoming' },
  { id: '6', label: 'Cycle Conclusion', date: 'August 21', status: 'upcoming' },
] as const;

export const METRICS = [
  { label: 'Overall Progress', value: '78.65%', icon: 'bar-chart-2', color: 'text-red-600' },
  { label: 'Total Criteria', value: '95', icon: 'folder', color: 'text-red-600' },
  { label: 'Completed Criteria', value: '52', icon: 'folder-check', color: 'text-red-600' },
  { label: 'Evidence Documents', value: '386', icon: 'file-text', color: 'text-red-600' },
  { label: 'Evidence (Completed)', value: '302', icon: 'file-check', color: 'text-red-600' },
  { label: 'Uploaded To DGA', value: '258', icon: 'refresh-cw', color: 'text-red-600' },
];

export const PERSPECTIVES = [
  {
    id: 'strategy',
    title: 'Strategy And Planning',
    percentage: 97.78,
    subItems: [
      { 
        id: '1', 
        title: 'Digital Transformation', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' }
        ] 
      },
      { 
        id: '2', 
        title: 'Digital Governance', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'in-progress' }
        ] 
      },
      { 
        id: '3', 
        title: 'Enterprise Architecture', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' }
        ] 
      },
    ]
  },
  {
    id: 'culture',
    title: 'Organization And Culture',
    percentage: 70.83,
    subItems: [
      { 
        id: '1', 
        title: 'Digital Culture And Environment', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'completed' }
        ] 
      },
      { 
        id: '2', 
        title: 'Leadership Development', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' }
        ] 
      },
      { 
        id: '3', 
        title: 'Skills & Capacity Building', 
        items: [
          { id: '1', status: 'in-progress' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' }
        ] 
      },
    ]
  },
  {
    id: 'process',
    title: 'Operations And Execution',
    percentage: 80.00,
    subItems: [
      { 
        id: '1', 
        title: 'Business Processes', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' },
          { id: '4', status: 'completed' }
        ] 
      },
    ]
  },
  {
    id: 'business',
    title: 'Business Continuity',
    percentage: 90.59,
    subItems: [
      { 
        id: '1', 
        title: 'Risk Management', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' },
          { id: '5', status: 'completed' }
        ] 
      },
      { 
        id: '2', 
        title: 'Business Continuity', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'partial' },
          { id: '3', status: 'partial' },
          { id: '4', status: 'completed' },
          { id: '5', status: 'completed' },
          { id: '6', status: 'partial' },
          { id: '7', status: 'completed' }
        ] 
      },
    ]
  },
   {
    id: 'it',
    title: 'Information Technology',
    percentage: 75.00,
    subItems: [
      { 
        id: '1', 
        title: 'Support Systems', 
        items: [
          { id: '1', status: 'blue-dark' }, // Represents fully uploaded/blue
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' },
          { id: '5', status: 'completed' }
        ] 
      },
      { 
        id: '2', 
        title: 'IT Infrastructure', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' },
          { id: '5', status: 'blue-dark' },
          { id: '6', status: 'completed' }
        ] 
      },
      { 
        id: '3', 
        title: 'Cloud Infrastructure', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'blue-dark' }
        ] 
      },
    ]
  },
  {
    id: 'gov',
    title: 'Comprehensive Governance',
    percentage: 64.44,
    subItems: [
      { 
        id: '1', 
        title: 'Governance Platforms', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'partial' },
          { id: '5', status: 'completed' },
          { id: '6', status: 'completed' },
          { id: '7', status: 'completed' },
          { id: '8', status: 'completed' },
          { id: '9', status: 'completed' }
        ] 
      },
    ]
  },
  {
    id: 'channels',
    title: 'Channels And Services',
    percentage: 100,
    subItems: [
      { 
        id: '1', 
        title: 'Service Quality', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' }
        ] 
      },
      { 
        id: '2', 
        title: 'Digital Channels', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' }
        ] 
      },
    ]
  },
  {
    id: 'beneficiary',
    title: 'Beneficiary Centralization',
    percentage: 60.00,
    subItems: [
      { 
        id: '1', 
        title: 'User Engagement', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' },
          { id: '4', status: 'in-progress' }
        ] 
      },
      { 
        id: '2', 
        title: 'User Relationship', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' }
        ] 
      },
      { 
        id: '3', 
        title: 'User Experience', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'completed' },
          { id: '4', status: 'completed' },
          { id: '5', status: 'completed' }
        ] 
      },
    ]
  },
  {
    id: 'data',
    title: 'Government Data',
    percentage: 87.50,
    subItems: [
      { 
        id: '1', 
        title: 'Data Governance', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' }
        ] 
      },
      { 
        id: '2', 
        title: 'Data Usage & Availability', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'in-progress' },
          { id: '3', status: 'in-progress' }
        ] 
      },
      { 
        id: '3', 
        title: 'Open Data', 
        items: [
          { id: '1', status: 'completed' },
          { id: '2', status: 'completed' },
          { id: '3', status: 'in-progress' }
        ] 
      },
    ]
  },
    {
    id: 'research',
    title: 'Research And Innovation',
    percentage: 17.65,
    subItems: [
      { 
        id: '1', 
        title: 'Innovation', 
        items: [
          { id: '1', status: 'delayed' },
          { id: '2', status: 'delayed' },
          { id: '3', status: 'delayed' },
          { id: '4', status: 'delayed' }
        ] 
      },
      { 
        id: '2', 
        title: 'Creative Solutions', 
        items: [
          { id: '1', status: 'in-progress' },
          { id: '2', status: 'delayed' }
        ] 
      },
    ]
  },
];

export const PERSPECTIVE_DETAILS = {
  id: 'digital-transformation-planning',
  title: 'Digital Transformation Strategic Planning',
  subtitle: 'Develop Comprehensive Strategic Plans For Digital Transformation Aligned With Organizational Goals',
  tag: 'Strategy & Planning',
  progress: 100,
  stats: [
    { label: 'Total Evidence', value: 4, icon: 'file-text' },
    { label: 'Under Review Evidence', value: 3, icon: 'file-search' },
    { label: 'In Progress Evidence', value: 2, icon: 'file-cog' },
    { label: 'Completed Evidence', value: 1, icon: 'file-check' },
  ],
  overview: [
    {
      label: 'Objective',
      content: "Develop A Digital Transformation Strategy Aligned With The Organization's Strategy And The Objectives Of Saudi Vision 2030."
    },
    {
      label: 'Implementation Requirements',
      content: "Prepare A Digital Transformation Strategy For The Transition To Electronic Government Transactions, Including The Following:\nA. The Organization's Vision, Mission, Strategic Pillars, And Strategic Objectives, And Their Alignment With The Organization's Overall Strategy.\nB. Strategic Initiatives, Programs, And Performance Indicators.\nC. A Clear Methodology For Integration And Coordination With Relevant External Entities To Achieve The Strategy's Objectives.\nD. Required Competencies, Capabilities, And Skills Necessary To Achieve The Strategy's Objectives."
    },
    {
      label: 'Evidence Documents',
      content: "Submit The Approved Digital Transformation Strategy That Includes All The Requirements Of This Standard, Provided That It Has Been Approved Within A Period Not Exceeding 36 Months."
    },
    {
      label: 'Related Regulations',
      content: "Council Of Ministers Resolution No. (40) Dated 27/2/1427H, Clause (16)."
    },
    {
      label: 'Scope',
      content: "All Government Entities."
    }
  ],
  leaders: [
    { name: 'Ahmed Al-Ali', role: 'Strategy Perspective' },
    { name: 'Ahmed Al-Ali', role: 'Strategy Perspective' } 
  ],
  evidence: [
    { 
      number: '5.4.1.1', 
      name: 'Digital_Transformation_Plan.Pdf', 
      lead: 'Ahmed Khaled', 
      preparer: 'Ahmed Khaled', 
      date: '2025-08-01', 
      dueDate: '2025-08-01', 
      status: 'Approved' 
    },
    { 
      number: '5.4.1.2', 
      name: 'KPI_Framework.Xlsx', 
      lead: 'Mona Hamed', 
      preparer: 'Mona Hamed', 
      date: '2025-08-01', 
      dueDate: '2025-08-01', 
      status: 'Pending Review' 
    },
    { 
      number: '5.4.1.3', 
      name: 'Roadmap_Version1.Docx', 
      lead: 'Rami AlSharif', 
      preparer: 'Rami AlSharif', 
      date: '2025-08-01', 
      dueDate: '2025-08-01', 
      status: 'Pending Review' 
    },
  ],
  comments: [
    { id: 1, author: 'Sara Ibrahim', initials: 'E', date: '2025-08-05', text: 'Ensure The Plan Includes A Clear Governance Model.' },
    { id: 2, author: 'Mona Hamed', initials: 'M', date: '2025-08-05', text: 'Ensure The Plan Includes A Clear Governance Model.' },
  ],
  activities: [
    { id: 1, text: 'Roadmap_Version1.Docx Uploaded By Rami AlSharif', time: '5 Mins Ago', color: 'red' },
    { id: 2, text: 'KPI_Framework.Xlsx Uploaded By Mona Hamed', time: '20 Mins Ago', color: 'red' },
    { id: 3, text: 'Digital_Transformation_Plan.Pdf Approved By Advisory Team', time: '1 Hour Ago', color: 'red' },
  ]
};
