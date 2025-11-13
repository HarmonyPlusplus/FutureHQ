import React from 'react'
import Classroom from '../../assets/classroom.png';
import Community from '../../assets/community.png';
import DirectMessage from '../../assets/Direct-Message.png';
import Project from '../../assets/Projects.png';
import Plus from '../../assets/Plus.png';
import AvatarActive from '../../assets/Avatar-active.png';
import Arrow from '../../assets/Arrow.png';


export const SidebarList = [
    {
        id: 1,
        name: "Announcements",
        icon: undefined,

        sublinks: [
            { id: "General", title: "General Announcements", path: "general", image: undefined },
            { id: "Classroom", title: "Class Room Announcements", path: "classroom", image: undefined },
        ]
    },
    {
        id: 2,
        name: "Classroom",
        icon: Classroom,
        arrow: Arrow,
        sublinks: [
            { id: "Course", title: "Course Outlines", path: "", image: undefined },
            { id: "ClassSchedule", title: "Class Schedule", path: "", image: undefined },
            { id: "Assignments", title: "Assignments", path: "", image: undefined },
            { id: "MyGrades", title: "My Grades", path: "", image: undefined },
            { id: "ClassResources", title: "Class Resources", path: "", image: undefined },
        ]
    },
    {
        id: 3,
        name: "Communities",
        icon: Community,
        arrow: Arrow,
        sublinks: [
            { id: "Future", title: "FutureLabs HQ", path: "", image: undefined },
            { id: "Design", title: "Design 2023", path: "", image: undefined },
        ]
    },
    {
        id: 4,
        name: "Create a Community",
        icon: Plus,
    },
    {
        id: 5,
        name: "Projects",
        icon: Project,
        arrow: Arrow,
        sublinks: [
            { id: "Project1", title: "Project Alpha", path: "", image: undefined },
            { id: "Project2", title: "Project Beta", path: "", image: undefined },
        ]
    },
    {
        id: 6,
        name: "Direct Messages",
        icon: DirectMessage,
        arrow: Arrow,
        sublinks: [
            { id: "OliviaRhye1", image: AvatarActive, title: "Olivia Rhye", path: "" },
            { id: "OliviaRhye2", image: AvatarActive, title: "Olivia Rhye", path: "" },
            { id: "OliviaRhye3", image: AvatarActive, title: "Olivia Rhye", path: "" },
        ]
    },

]