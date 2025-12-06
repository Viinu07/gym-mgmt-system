export const MOCK_TENANTS = [
    { id: 1, name: 'Muscle Factory', owner: 'John Doe', users: 154, status: 'Active', joined: '2023-01-15' },
    { id: 2, name: 'Fit Life Gym', owner: 'Jane Smith', users: 89, status: 'Active', joined: '2023-02-20' },
    { id: 3, name: 'Iron Paradise', owner: 'Alex Johnson', users: 245, status: 'Active', joined: '2023-03-10' },
    { id: 4, name: 'Crossfit 101', owner: 'Mike Tyson', users: 45, status: 'Inactive', joined: '2023-04-05' },
    { id: 5, name: 'Yoga Studio', owner: 'Sarah Connor', users: 120, status: 'Active', joined: '2023-05-12' },
];

export const MOCK_MEMBERS = [
    { id: 1, name: 'John Doe', plan: 'Gold Plan', type: 'Personal', joinDate: '2023-01-10', expiryDate: '2023-12-10', status: 'Active', phone: '+919876543210' },
    { id: 2, name: 'Sarah Miller', plan: 'Silver Plan', type: 'General', joinDate: '2023-03-15', expiryDate: '2023-09-15', status: 'Active', phone: '+919876543211' },
    { id: 3, name: 'Mike Ross', plan: 'Platinum Plan', type: 'Personal', joinDate: '2023-06-01', expiryDate: '2023-12-01', status: 'Expiring Soon', phone: '+919876543212' },
    { id: 4, name: 'Rachel Green', plan: 'Silver Plan', type: 'General', joinDate: '2023-02-20', expiryDate: '2023-05-20', status: 'Expired', phone: '+919876543213' },
    { id: 5, name: 'Harvey Specter', plan: 'Platinum Plan', type: 'Personal', joinDate: '2023-01-01', expiryDate: '2024-01-01', status: 'Active', phone: '+919876543214' },
];

export const MOCK_ENQUIRIES = [
    { id: 1, name: 'Emily Blunt', phone: '+919876543220', date: '2023-10-25', status: 'New', interest: 'Yoga' },
    { id: 2, name: 'Chris Evans', phone: '+919876543221', date: '2023-10-24', status: 'Followed Up', interest: 'Weight Training' },
    { id: 3, name: 'Scarlett Johansson', phone: '+919876543222', date: '2023-10-23', status: 'Converted', interest: 'Personal Training' },
    { id: 4, name: 'Robert Downey Jr.', phone: '+919876543223', date: '2023-10-22', status: 'New', interest: 'General Fitness' },
];
