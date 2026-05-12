import { Check, Lock, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SkillTree.css';

const nodes = [
  { id: 1, label: 'Ancient Egypt', status: 'completed', x: 50, y: 10 },
  { id: 2, label: 'Mesopotamia', status: 'completed', x: 20, y: 30 },
  { id: 3, label: 'Ancient Rome', status: 'active', x: 80, y: 40 },
  { id: 4, label: 'Mongol Empire', status: 'locked', x: 30, y: 60 },
  { id: 5, label: 'Mughal Empire', status: 'locked', x: 70, y: 80 },
];

const paths = [
  { from: 1, to: 2, active: true },
  { from: 1, to: 3, active: true },
  { from: 2, to: 4, active: false },
  { from: 3, to: 5, active: false },
];

const SkillTree = () => {
  const navigate = useNavigate();

  const handleNodeClick = (status) => {
    if (status === 'active' || status === 'completed') {
      navigate('/story');
    }
  };

  return (
    <div className="page-transition skill-tree-page">
      <div className="skill-tree-header">
        <h1 className="cinematic-text text-center">Journey</h1>
        <p className="text-center text-muted">Unlock the eras of history</p>
      </div>

      <div className="tree-container">
        {/* Render paths (simplified as SVG lines) */}
        <svg className="tree-paths" width="100%" height="100%">
          {paths.map((path, i) => {
            const fromNode = nodes.find(n => n.id === path.from);
            const toNode = nodes.find(n => n.id === path.to);
            return (
              <line 
                key={i}
                x1={`${fromNode.x}%`} 
                y1={`${fromNode.y}%`} 
                x2={`${toNode.x}%`} 
                y2={`${toNode.y}%`} 
                className={`path-line ${path.active ? 'path-active' : ''}`}
              />
            );
          })}
        </svg>

        {/* Render nodes */}
        {nodes.map(node => (
          <div 
            key={node.id} 
            className={`tree-node ${node.status}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => handleNodeClick(node.status)}
          >
            <div className="node-circle flex-center">
              {node.status === 'completed' && <Check size={20} />}
              {node.status === 'active' && <Star size={20} className="text-gold" />}
              {node.status === 'locked' && <Lock size={18} className="text-muted" />}
            </div>
            <span className="node-label">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillTree;
