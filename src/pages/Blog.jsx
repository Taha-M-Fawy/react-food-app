import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../components/home/blog/blog.css'
import Heading from '../components/common/Heading'
import { blogPosts } from '../components/data/Data'

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialPostId = searchParams.get('post')
  const [expandedId, setExpandedId] = useState(initialPostId || null)

  useEffect(() => {
    if (initialPostId) {
      setExpandedId(initialPostId)
    }
  }, [initialPostId])

  const handleToggle = (postId) => {
    const nextId = expandedId === postId ? null : postId
    setExpandedId(nextId)
    if (nextId) {
      setSearchParams({ post: nextId })
    } else {
      setSearchParams({})
    }
  }

  return (
    <section className="blog">
      <div className="scontainer">
        <Heading subtitle="Kitchen Stories" title="FOODBAZ JOURNAL" />
        <div className="content grid2">
          {blogPosts.map((post) => {
            const isExpanded = expandedId === post.id
            return (
              <article className="box" key={post.id}>
                <div className="text">
                  <span>
                    {post.date} &bull; {post.readTime}
                  </span>
                  <h3>{post.name}</h3>
                  <p>{isExpanded ? post.content : post.excerpt}</p>
                </div>
                <div className="image">
                  <img src={post.cover} alt={post.name} />
                </div>
                <button
                  type="button"
                  className="blog-read-btn"
                  onClick={() => handleToggle(post.id)}
                  aria-expanded={isExpanded}
                >
                  <i className="fa fa-long-arrow-alt-right" aria-hidden="true" />{' '}
                  {isExpanded ? 'SHOW LESS' : 'READ FULL ARTICLE'}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
