"use client"
import { SeoImg } from "@/app/components/SeoImg";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "@/utils/api";
import { defaultAltText } from "@/utils/helper";

const BlogDetailClient = () => {
  const [blogDetails, setBlogDetails] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = window.location.pathname;
    const slug = path.split('/').pop();
    const blogId = new URLSearchParams(window.location.search).get("id") ?? null;
    const fetchContentManagerPages = async () => {
      try {
        const endpoint = blogId ? `/cms-blog/${blogId}` : `/cms-blog/blog-slug/${slug}`;
        const response = await api.get(endpoint, {});

        if (response.data) {
          setBlogDetails(response.data);
          setLoading(false);
        }
      } catch (err) {
        toast.error(err.message ?? "Failed to fetch data. Please try again.");
        setLoading(false);
      }
    };

    fetchContentManagerPages();
  }, []);

  return (
    <main>
      <div className="blog_deatil">
        <div className="container">
          <div className="row my-5 justify-content-center mx-0">
            <div className="col-lg-10">
              <h2 className="pb-3">
                {blogDetails?.title }
              </h2>
              <div className="blog-img">
                {blogDetails?.image && (
                  <SeoImg
                    src={blogDetails?.image}
                    className="image_blog"
                    alt={blogDetails?.image_alt || blogDetails?.title || defaultAltText}
                  decoding="async"  loading="lazy" />
                )}
              </div>
              <div className="details py-4">
              <p dangerouslySetInnerHTML={{ __html: blogDetails?.description }}></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />
    </main>
  );
};

export default BlogDetailClient;
