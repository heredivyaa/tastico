import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/admin/",
                "/partner/",
                "/user/", // Optional: Disallow indexing of user dashboard pages
            ],
        },
        sitemap: "https://www.tastico.co.in/sitemap.xml",
    };
}
