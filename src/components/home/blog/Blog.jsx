import React from 'react'
import { Link } from 'react-router-dom'
import './blog.css'
import Heading from '../../common/Heading'
import { blogPosts } from '../../data/Data'

export default function Blog() {
  return (
    <section className="blog">
      <div className="scontainer">
        <Heading subtitle="Kitchen Stories" title="LATEST NEWS & BLOG" />

        <div className="content grid2">
          {blogPosts.map((post) => (
            <article className="box" key={post.id}>
              <div className="text">
                <span>
                  {post.date} &bull; {post.readTime}
                </span>
                <h3>{post.name}</h3>
                <p>{post.excerpt}</p>
              </div>
              <div className="image">
                <img src={post.cover} alt={post.name} />
              </div>
              <Link to={`/blog?post=${encodeURIComponent(post.id)}`}>
                <i className="fa fa-long-arrow-alt-right" aria-hidden="true" /> READ MORE
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
