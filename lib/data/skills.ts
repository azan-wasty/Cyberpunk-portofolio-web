import type { SkillGroup } from "@/types";
export const skillGroups: SkillGroup[] = [
    {
        id: "programming-languages",
        label: "Programming Languages",
        skills: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL", "Assembly (x86)"],
        accent: "yellow",
    },
    {
        id: "frontend",
        label: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Framer Motion"],
        accent: "cyan",
    },
    {
        id: "backend",
        label: "Backend",
        skills: ["Node.js", "Express", "Prisma", "REST APIs", "FastAPI", "SQLAlchemy", "Alembic", "Odoo"],
        accent: "red",
    },
    {
        id: "data",
        label: "Data & ML",
        skills: ["Pandas", "Scikit-learn", "XGBoost", "PyTorch", "Hugging Face", "librosa", "Streamlit", "PostgreSQL", "MSSQL"],
        accent: "yellow",
    },
    {
        id: "data-engineering",
        label: "Data Engineering & BI",
        skills: ["PySpark", "Databricks", "Delta Lake", "Medallion Architecture", "Star & Snowflake Schemas", "Power BI"],
        accent: "cyan",
    },
    {
        id: "tools",
        label: "Tools & Systems",
        skills: ["Git", "SFML", "Vercel", "Render", "Railway", "Netlify", "Supabase", "Docker"],
        accent: "cyan",
    },
    {
        id: "coursework",
        label: "Relevant Coursework",
        skills: ["Programming Fundamentals", "Object Oriented Programming", "Data Structures & Algorithms", "Database Management Systems", "Data Science", "Software Engineering", "Operating Systems", "Computer Organization & Assembly Language", "Artificial Intelligence", "Data Warehousing & BI", "Data Analysis & Visualization", "Design & Analysis of Algorithms"],
        accent: "red",
    },
];
