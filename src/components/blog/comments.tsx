'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Send, User, Heart, Flag, Reply } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar } from '@/components/ui/optimized-image'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

interface Comment {
  id: string
  author: {
    name: string
    email: string
    avatar?: string
    website?: string
  }
  content: string
  createdAt: string
  likes: number
  replies: Comment[]
  isLiked?: boolean
}

interface CommentsProps {
  postSlug: string
  className?: string
}

export function Comments({ postSlug, className }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    content: ''
  })

  // Load comments
  useEffect(() => {
    loadComments()
  }, [postSlug])

  const loadComments = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockComments: Comment[] = [
        {
          id: '1',
          author: {
            name: 'Alice Johnson',
            email: 'alice@example.com',
            avatar: '/images/avatars/alice.jpg'
          },
          content: 'Great article! I really enjoyed reading about this topic. The explanations were clear and the examples were very helpful.',
          createdAt: '2024-01-15T10:30:00Z',
          likes: 12,
          replies: [
            {
              id: '2',
              author: {
                name: 'Bob Smith',
                email: 'bob@example.com'
              },
              content: 'I agree! The section about performance optimization was particularly useful.',
              createdAt: '2024-01-15T14:20:00Z',
              likes: 5,
              replies: []
            }
          ]
        },
        {
          id: '3',
          author: {
            name: 'Carol Davis',
            email: 'carol@example.com',
            website: 'https://caroldavis.dev'
          },
          content: 'Thanks for sharing this! I have one question though - how would you handle this in a larger application?',
          createdAt: '2024-01-16T09:15:00Z',
          likes: 8,
          replies: []
        }
      ]
      
      setComments(mockComments)
    } catch (error) {
      toast.error('Failed to load comments')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent, parentId?: string) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.content.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newComment: Comment = {
        id: Date.now().toString(),
        author: {
          name: formData.name,
          email: formData.email,
          website: formData.website
        },
        content: formData.content,
        createdAt: new Date().toISOString(),
        likes: 0,
        replies: []
      }

      if (parentId) {
        // Add as reply
        setComments(prev => addReplyToComment(prev, parentId, newComment))
        setReplyingTo(null)
      } else {
        // Add as top-level comment
        setComments(prev => [newComment, ...prev])
      }

      // Reset form
      setFormData({ name: '', email: '', website: '', content: '' })
      toast.success('Comment posted successfully!')
    } catch (error) {
      toast.error('Failed to post comment')
    } finally {
      setIsSubmitting(false)
    }
  }

  const addReplyToComment = (comments: Comment[], parentId: string, reply: Comment): Comment[] => {
    return comments.map(comment => {
      if (comment.id === parentId) {
        return { ...comment, replies: [...comment.replies, reply] }
      }
      if (comment.replies.length > 0) {
        return { ...comment, replies: addReplyToComment(comment.replies, parentId, reply) }
      }
      return comment
    })
  }

  const handleLike = async (commentId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300))
      
      setComments(prev => updateCommentLike(prev, commentId))
    } catch (error) {
      toast.error('Failed to like comment')
    }
  }

  const updateCommentLike = (comments: Comment[], commentId: string): Comment[] => {
    return comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
          isLiked: !comment.isLiked
        }
      }
      if (comment.replies.length > 0) {
        return { ...comment, replies: updateCommentLike(comment.replies, commentId) }
      }
      return comment
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    if (diffInHours < 48) return 'Yesterday'
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Comments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-muted rounded-full animate-pulse" />
                  <div className="space-y-1">
                    <div className="h-4 bg-muted rounded w-24 animate-pulse" />
                    <div className="h-3 bg-muted rounded w-16 animate-pulse" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full animate-pulse" />
                  <div className="h-4 bg-muted rounded w-5/6 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Comments ({comments.reduce((acc, comment) => acc + 1 + comment.replies.length, 0)})
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Comment Form */}
        <form onSubmit={(e) => handleSubmit(e)} className="space-y-4">
          <h3 className="text-lg font-medium">Leave a Comment</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              placeholder="Name *"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
            />
            <Input
              type="email"
              placeholder="Email *"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              required
            />
            <Input
              type="url"
              placeholder="Website (optional)"
              value={formData.website}
              onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
            />
          </div>
          
          <Textarea
            placeholder="Share your thoughts..."
            value={formData.content}
            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
            rows={4}
            required
          />
          
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="animate-spin h-4 w-4 mr-2">⟳</div>
                Posting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Post Comment
              </>
            )}
          </Button>
        </form>

        <Separator />

        {/* Comments List */}
        <div className="space-y-6">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No comments yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            comments.map(comment => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onLike={handleLike}
                onReply={(id) => setReplyingTo(id)}
                replyingTo={replyingTo}
                formData={formData}
                setFormData={setFormData}
                onSubmitReply={handleSubmit}
                isSubmitting={isSubmitting}
              />
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Comment Item Component
function CommentItem({
  comment,
  onLike,
  onReply,
  replyingTo,
  formData,
  setFormData,
  onSubmitReply,
  isSubmitting
}: {
  comment: Comment
  onLike: (id: string) => void
  onReply: (id: string) => void
  replyingTo: string | null
  formData: any
  setFormData: any
  onSubmitReply: (e: React.FormEvent, parentId: string) => void
  isSubmitting: boolean
}) {
  const [showReplyForm, setShowReplyForm] = useState(false)

  const handleReply = () => {
    onReply(comment.id)
    setShowReplyForm(true)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <Avatar
          src={comment.author.avatar}
          name={comment.author.name}
          size="md"
        />
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium">{comment.author.name}</span>
            {comment.author.website && (
              <Badge variant="secondary" className="text-xs">
                <a 
                  href={comment.author.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  🌐 Website
                </a>
              </Badge>
            )}
            <span className="text-sm text-muted-foreground">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          
          <p className="text-sm leading-relaxed">{comment.content}</p>
          
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike(comment.id)}
              className={`gap-1 ${comment.isLiked ? 'text-red-600' : 'text-muted-foreground'}`}
            >
              <Heart className={`h-4 w-4 ${comment.isLiked ? 'fill-current' : ''}`} />
              {comment.likes}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReply}
              className="gap-1 text-muted-foreground"
            >
              <Reply className="h-4 w-4" />
              Reply
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-muted-foreground"
            >
              <Flag className="h-4 w-4" />
              Report
            </Button>
          </div>
        </div>
      </div>

      {/* Reply Form */}
      {showReplyForm && replyingTo === comment.id && (
        <div className="ml-12 space-y-3">
          <form onSubmit={(e) => onSubmitReply(e, comment.id)} className="space-y-3">
            <Textarea
              placeholder="Write a reply..."
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              rows={3}
              autoFocus
            />
            <div className="flex gap-2">
              <Button type="submit" size="sm" disabled={isSubmitting}>
                {isSubmitting ? 'Posting...' : 'Post Reply'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowReplyForm(false)
                  setFormData(prev => ({ ...prev, content: '' }))
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Replies */}
      {comment.replies.length > 0 && (
        <div className="ml-12 space-y-4">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onLike={onLike}
              onReply={onReply}
              replyingTo={replyingTo}
              formData={formData}
              setFormData={setFormData}
              onSubmitReply={onSubmitReply}
              isSubmitting={isSubmitting}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) return 'Just now'
  if (diffInHours < 24) return `${diffInHours} hours ago`
  if (diffInHours < 48) return 'Yesterday'
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}