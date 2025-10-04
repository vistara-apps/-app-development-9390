import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Building, 
  MapPin, 
  Users, 
  MessageCircle, 
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import Card from '../components/UI/Card';
import ProgressTracker from '../components/UI/ProgressTracker';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Documents Completed', value: '2', total: '4', icon: FileText, color: 'text-success' },
    { label: 'Days in Country', value: '45', icon: Clock, color: 'text-primary' },
    { label: 'Next Priority', value: 'Driver\'s License', icon: AlertCircle, color: 'text-warning' },
    { label: 'Settlement Progress', value: '65%', icon: TrendingUp, color: 'text-accent' },
  ];

  const quickActions = [
    {
      title: 'Complete Document Timeline',
      description: 'Track your essential documents',
      icon: FileText,
      href: '/documents',
      status: 'in-progress',
    },
    {
      title: 'Find Banking Options',
      description: 'Open your first US bank account',
      icon: Building,
      href: '/banking',
      status: 'completed',
    },
    {
      title: 'Explore Neighborhoods',
      description: 'Find your perfect home area',
      icon: MapPin,
      href: '/neighborhoods',
      status: 'pending',
    },
    {
      title: 'Learn Cultural Norms',
      description: 'Navigate social situations',
      icon: Users,
      href: '/culture',
      status: 'pending',
    },
  ];

  const timelineSteps = [
    { id: '1', title: 'Arrive', status: 'completed' as const },
    { id: '2', title: 'SSN', status: 'completed' as const },
    { id: '3', title: 'Banking', status: 'completed' as const },
    { id: '4', title: 'License', status: 'in-progress' as const },
    { id: '5', title: 'Credit', status: 'pending' as const },
    { id: '6', title: 'Settled', status: 'pending' as const },
  ];

  return (
    <div className="p-lg space-y-xl">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-text">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-text-muted mt-1">
          Here's your settlement progress in {user?.destinationCity}, {user?.destinationCountry}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">{stat.label}</p>
                  <p className="text-xl font-semibold text-text mt-1">
                    {stat.value}
                    {stat.total && <span className="text-text-muted">/{stat.total}</span>}
                  </p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Progress Timeline */}
      <Card className="p-lg">
        <h2 className="text-lg font-semibold text-text mb-lg">Settlement Timeline</h2>
        <ProgressTracker steps={timelineSteps} />
      </Card>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-text mb-lg">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} to={action.href}>
                <Card variant="interactive" className="p-lg">
                  <div className="flex items-start space-x-md">
                    <div className="flex-shrink-0">
                      <div className={`p-sm rounded-lg ${
                        action.status === 'completed' 
                          ? 'bg-success text-white'
                          : action.status === 'in-progress'
                          ? 'bg-primary text-white'
                          : 'bg-bg-secondary text-text-muted'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text">{action.title}</h3>
                      <p className="text-sm text-text-muted mt-1">{action.description}</p>
                      <div className="mt-sm">
                        <span className={`text-xs px-sm py-xs rounded ${
                          action.status === 'completed'
                            ? 'bg-success text-white'
                            : action.status === 'in-progress'
                            ? 'bg-primary text-white'
                            : 'bg-warning text-white'
                        }`}>
                          {action.status === 'completed' ? 'Completed' :
                           action.status === 'in-progress' ? 'In Progress' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-lg">
        <h2 className="text-lg font-semibold text-text mb-lg">Recent Activity</h2>
        <div className="space-y-md">
          <div className="flex items-center space-x-md">
            <CheckCircle className="w-5 h-5 text-success" />
            <div>
              <p className="text-sm font-medium text-text">Bank account opened</p>
              <p className="text-xs text-text-muted">2 days ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-md">
            <CheckCircle className="w-5 h-5 text-success" />
            <div>
              <p className="text-sm font-medium text-text">SSN application completed</p>
              <p className="text-xs text-text-muted">1 week ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-md">
            <AlertCircle className="w-5 h-5 text-warning" />
            <div>
              <p className="text-sm font-medium text-text">Driver's license appointment scheduled</p>
              <p className="text-xs text-text-muted">Tomorrow at 2:00 PM</p>
            </div>
          </div>
        </div>
      </Card>

      {/* AI Assistant CTA */}
      <Card className="p-lg bg-gradient-to-r from-accent-light to-primary/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-text">Need help with anything?</h3>
            <p className="text-sm text-text-muted mt-1">
              Ask our AI assistant any questions about settling in the US
            </p>
          </div>
          <Link to="/chat" className="btn-primary">
            <MessageCircle className="w-4 h-4 mr-sm" />
            Ask AI
          </Link>
        </div>
      </Card>
    </div>
  );
}