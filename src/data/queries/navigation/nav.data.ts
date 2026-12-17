import { INavbarItems } from "@/components/features/navigation/types/navbar.types";

const NAVMENUS: INavbarItems[] = [
  {
    id: "services",
    position: "a",
    label: "Services",
    child: [
      {
        contentType: "list",
        position: "a",
        span: 3,
        heading: "Core Services",
        children: [
          {
            label: "Influencer Marketing",
            href: "/services/influencer-marketing",
          },
          {
            label: "Content Production",
            href: "/services/content-production",
          },
          {
            label: "Social Media Management",
            href: "/services/social-media-management",
          },
          {
            label: "Website Development",
            href: "/services/premium-website-development",
          },
        ],
      },
    ],
  },
  {
    id: "industries",
    position: "b",
    label: "Industries",
    child: [
      {
        contentType: "list",
        position: "ab",
        span: 1,
        heading: "Industries",
        children: [
          {
            label: "Hospitality",
            href: "/industries/hospitality",
          },
          {
            label: "Wellness",
            href: "/industries/wellness",
          },
          {
            label: "Fitness",
            href: "/industries/fitness",
          },
        ],
      },
    ],
  },
  {
    id: "regions",
    position: "c",
    label: "Regions",
    child: [
      {
        contentType: "list",
        position: "a",
        span: 3,
        heading: "Regions",
        children: [
          {
            label: "United States",
            href: "/us",
          },
          {
            label: "UAE",
            href: "/uae",
          },
          {
            label: "India",
            href: "/in",
          },
          {
            label: "Others",
            href: "/ot",
          },
        ],
      },
    ],
  },
  {
    id: "blogs",
    position: "d",
    label: "Resources",
    href: "/blogs",
    child: [
      {
        contentType: "banner",
        position: "a",
        span: 2,
        tag: "cms:blogs:0",
      },
      {
        contentType: "list",
        heading: "Resources",
        position: "b",
        span: 1,
        children: [
          {
            label: "Free Guide to GTM",
            href: "#",
            description: "Free guide to GTM Strategy",
          },
          {
            label: "Free Guide to Website Redesign",
            href: "#",
            description: "Free guide to GTM Strategy",
          },
          {
            label: "Free Guide to AI for Web",
            href: "#",
            description: "Free guide to GTM Strategy",
          },
        ],
      },
    ],
  },
];

export default NAVMENUS;
