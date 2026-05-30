-- ============================================================
-- SWE310 – Software House Project Management System
-- Database Script: Schema + Seed Data
-- Student: [Your Name] | [Your ID]
-- Academic Session: 2026/04
-- ============================================================

-- Create and use the database
CREATE DATABASE SoftwareHouseDB;
GO

USE SoftwareHouseDB;
GO

-- ============================================================
-- TABLE: Clients
-- ============================================================
CREATE TABLE Clients (
    ClientID  INT           IDENTITY(1,1) PRIMARY KEY,
    Name      NVARCHAR(100) NOT NULL,
    Email     NVARCHAR(100) NOT NULL,
    Phone     NVARCHAR(20)  NOT NULL,
    Company   NVARCHAR(100) NOT NULL
);
GO

-- ============================================================
-- TABLE: Developers
-- ============================================================
CREATE TABLE Developers (
    DeveloperID INT           IDENTITY(1,1) PRIMARY KEY,
    Name        NVARCHAR(100) NOT NULL,
    Email       NVARCHAR(100) NOT NULL,
    Position    NVARCHAR(50)  NOT NULL
);
GO

-- ============================================================
-- TABLE: Projects
-- ============================================================
CREATE TABLE Projects (
    ProjectID   INT           IDENTITY(1,1) PRIMARY KEY,
    Name        NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500) NOT NULL,
    StartDate   DATETIME2     NOT NULL,
    Deadline    DATETIME2     NOT NULL,
    Status      VARCHAR(20)   NOT NULL DEFAULT 'Planning'
        CONSTRAINT CK_Project_Status
        CHECK (Status IN ('Planning', 'InProgress', 'OnHold', 'Completed')),
    Priority    VARCHAR(20)   NOT NULL DEFAULT 'Medium'
        CONSTRAINT CK_Project_Priority
        CHECK (Priority IN ('Low', 'Medium', 'High', 'Critical')),
    ClientID    INT           NOT NULL,
    CONSTRAINT FK_Projects_Clients
        FOREIGN KEY (ClientID) REFERENCES Clients(ClientID)
        ON DELETE CASCADE
);
GO

-- ============================================================
-- TABLE: ProjectAssignments
-- ============================================================
CREATE TABLE ProjectAssignments (
    AssignmentID INT           IDENTITY(1,1) PRIMARY KEY,
    ProjectID    INT           NOT NULL,
    DeveloperID  INT           NOT NULL,
    AssignedDate DATETIME2     NOT NULL,
    Role         NVARCHAR(50)  NOT NULL,
    CONSTRAINT FK_Assignments_Projects
        FOREIGN KEY (ProjectID) REFERENCES Projects(ProjectID)
        ON DELETE CASCADE,
    CONSTRAINT FK_Assignments_Developers
        FOREIGN KEY (DeveloperID) REFERENCES Developers(DeveloperID)
        ON DELETE CASCADE
);
GO

-- ============================================================
-- SEED DATA: Clients (10 rows)
-- ============================================================
INSERT INTO Clients (Name, Email, Phone, Company) VALUES
('Ahmed Al-Rashidi',  'ahmed@techcorp.com',    '+60112345678', 'TechCorp Solutions'),
('Sarah Johnson',     'sarah@digitalpeak.com', '+60198765432', 'Digital Peak'),
('Mohammed Al-Farsi', 'mfarsi@cloudbase.io',   '+60187654321', 'CloudBase IO'),
('Emily Chen',        'emily@nexagroup.com',   '+60176543210', 'Nexa Group'),
('Khalid Al-Otaibi',  'khalid@smartsys.com',   '+60165432109', 'SmartSys Inc'),
('Priya Nair',        'priya@byteworks.dev',   '+60154321098', 'ByteWorks Dev'),
('James Whitmore',    'james@alphastack.com',  '+60143210987', 'AlphaStack'),
('Fatimah Zahra',     'fatimah@innovatech.my', '+60132109876', 'InnovaTech MY'),
('David Lim',         'david@codebridge.com',  '+60121098765', 'CodeBridge'),
('Nurul Izzah',       'nurul@softlaunch.my',   '+60110987654', 'SoftLaunch MY');
GO

-- ============================================================
-- SEED DATA: Developers (10 rows)
-- ============================================================
INSERT INTO Developers (Name, Email, Position) VALUES
('Ali Hassan',      'ali.hassan@dev.com',  'Full Stack Developer'),
('Mei Ling',        'mei.ling@dev.com',    'Frontend Developer'),
('Omar Siddiqui',   'omar.s@dev.com',      'Backend Developer'),
('Rachel Tan',      'rachel.tan@dev.com',  'UI/UX Designer'),
('Yusuf Osman',     'yusuf.o@dev.com',     'DevOps Engineer'),
('Siti Aminah',     'siti.a@dev.com',      'Mobile Developer'),
('Kevin Park',      'kevin.park@dev.com',  'Backend Developer'),
('Lina Mahmoud',    'lina.m@dev.com',      'Full Stack Developer'),
('Raj Patel',       'raj.patel@dev.com',   'Frontend Developer'),
('Hassan Al-Amri',  'hassan.a@dev.com',    'Software Architect');
GO

-- ============================================================
-- SEED DATA: Projects (10 rows)
-- ============================================================
INSERT INTO Projects (Name, Description, StartDate, Deadline, Status, Priority, ClientID) VALUES
('E-Commerce Platform',    'Full-stack online store with payment integration',       '2025-01-10', '2025-06-30', 'Completed',  'High',     1),
('HR Management System',   'Internal HR portal for employee management',             '2025-02-01', '2025-08-01', 'InProgress', 'High',     2),
('Cloud Migration',        'Migrate on-premise infrastructure to AWS',               '2025-03-15', '2025-07-15', 'InProgress', 'Critical', 3),
('Mobile Banking App',     'Cross-platform mobile app for banking services',         '2025-04-01', '2025-09-30', 'Planning',   'Critical', 4),
('CRM Dashboard',          'Customer relationship management dashboard',             '2025-01-20', '2025-05-20', 'Completed',  'Medium',   5),
('Inventory System',       'Real-time inventory tracking and reporting system',      '2025-05-01', '2025-10-01', 'InProgress', 'Medium',   6),
('AI Chatbot Integration', 'GPT-based support chatbot for customer service',         '2025-03-01', '2025-06-01', 'OnHold',     'High',     7),
('Portfolio Website',      'Corporate portfolio website with CMS',                   '2025-02-15', '2025-04-15', 'Completed',  'Low',      8),
('ERP System',             'Enterprise resource planning system for manufacturing',  '2025-04-10', '2025-12-31', 'InProgress', 'Critical', 9),
('Learning Platform',      'Online learning management system with video support',   '2025-05-15', '2025-11-15', 'Planning',   'Medium',   10);
GO

-- ============================================================
-- SEED DATA: ProjectAssignments (10 rows)
-- ============================================================
INSERT INTO ProjectAssignments (ProjectID, DeveloperID, AssignedDate, Role) VALUES
(1,  1,  '2025-01-10', 'Full Stack Developer'),
(1,  2,  '2025-01-12', 'Frontend Developer'),
(2,  3,  '2025-02-01', 'Backend Developer'),
(2,  4,  '2025-02-03', 'UI/UX Designer'),
(3,  5,  '2025-03-15', 'DevOps Engineer'),
(3,  7,  '2025-03-16', 'Backend Developer'),
(4,  6,  '2025-04-01', 'Mobile Developer'),
(5,  8,  '2025-01-20', 'Full Stack Developer'),
(6,  9,  '2025-05-01', 'Frontend Developer'),
(9,  10, '2025-04-10', 'Software Architect');
GO

-- ============================================================
-- VERIFY DATA
-- ============================================================
SELECT 'Clients'           AS TableName, COUNT(*) AS Rows FROM Clients
UNION ALL
SELECT 'Developers',                     COUNT(*)         FROM Developers
UNION ALL
SELECT 'Projects',                       COUNT(*)         FROM Projects
UNION ALL
SELECT 'ProjectAssignments',             COUNT(*)         FROM ProjectAssignments;
GO
