import Button from '../molecules/Button'
import Badge from '../molecules/Badge'
import './JiraCard.css'

export default function JiraCard({ 
  title, 
  description, 
  issueId, 
  status = 'todo', 
  priority = 'medium',
  assignee = null,
  dueDate = null,
  onAction = null 
}) {
  const statusMap = {
    'todo': { label: 'To Do', variant: 'default' },
    'inprogress': { label: 'In Progress', variant: 'warning' },
    'done': { label: 'Done', variant: 'success' },
  }

  const priorityMap = {
    'low': { label: 'Low', variant: 'default' },
    'medium': { label: 'Medium', variant: 'warning' },
    'high': { label: 'High', variant: 'danger' },
  }

  const currentStatus = statusMap[status] || statusMap['todo']
  const currentPriority = priorityMap[priority] || priorityMap['medium']

  return (
    <div className="jira-card">
      <div className="jira-card__header">
        <div className="jira-card__title-section">
          <span className="jira-card__id">{issueId}</span>
          <h3 className="jira-card__title">{title}</h3>
        </div>
        <Badge text={currentStatus.label} variant={currentStatus.variant} />
      </div>

      <p className="jira-card__description">{description}</p>

      <div className="jira-card__metadata">
        <div className="jira-card__left">
          <Badge text={currentPriority.label} variant={currentPriority.variant} />
          {dueDate && <span className="jira-card__date">📅 {dueDate}</span>}
        </div>
        {assignee && <span className="jira-card__assignee">👤 {assignee}</span>}
      </div>

      <div className="jira-card__footer">
        <Button variant="secondary" onClick={() => onAction && onAction('view')}>
          View Details
        </Button>
        <Button variant="primary" onClick={() => onAction && onAction('assign')}>
          Assign to Me
        </Button>
      </div>
    </div>
  )
}
