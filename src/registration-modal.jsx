import { useState } from 'react';

export function RegistrationModal({ skills, saving, onRegister, close }) {
  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');
  const [target, setTarget] = useState('');
  const [skillId, setSkillId] = useState('');
  const [proficiency, setProficiency] = useState(70);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [formError, setFormError] = useState('');

  const addSkill = () => {
    if (!skillId) return;
    const skill = skills.find(item => item.id === skillId);
    if (!skill) return;
    const value = Math.max(1, Math.min(100, Number(proficiency)));
    setSelectedSkills(current => current.some(item => item.id === skill.id)
      ? current.map(item => item.id === skill.id ? { ...item, proficiency: value } : item)
      : [...current, { id: skill.id, name: skill.name, proficiency: value }]);
    setSkillId('');
  };

  const submit = async event => {
    event.preventDefault();
    setFormError('');
    if (!selectedSkills.length) {
      setFormError('Add at least one initial skill so SkillBridge can calculate recommendations.');
      return;
    }
    try {
      await onRegister({ name, headline, location, target, skills: selectedSkills });
    } catch (error) {
      setFormError(error.message || 'Could not create the candidate profile.');
    }
  };

  return <div className="modal-backdrop registration-backdrop" onMouseDown={close}>
    <section className="registration-modal" onMouseDown={event => event.stopPropagation()} aria-label="Register a candidate">
      <button className="close" onClick={close} aria-label="Close registration">×</button>
      <p className="mono">NEW CANDIDATE</p>
      <h2>Create your career graph</h2>
      <p>Register a profile and a few skills. SkillBridge will immediately compare those skill relationships with every job in CognoDB.</p>
      <form onSubmit={submit}>
        <div className="registration-grid">
          <label>Full name<input value={name} onChange={event => setName(event.target.value)} placeholder="Your full name" required /></label>
          <label>Location<input value={location} onChange={event => setLocation(event.target.value)} placeholder="Hyderabad, India" required /></label>
          <label className="registration-wide">Career direction<input value={target} onChange={event => setTarget(event.target.value)} placeholder="Backend Developer" required /></label>
          <label className="registration-wide">Short headline <span>(optional)</span><input value={headline} onChange={event => setHeadline(event.target.value)} placeholder="Developer interested in dependable backend systems" /></label>
        </div>
        <div className="registration-skills">
          <div><p className="mono">INITIAL SKILLS</p><small>Choose each skill and its current proficiency. You can add more later from Profile.</small></div>
          <div className="registration-skill-input"><select value={skillId} onChange={event => setSkillId(event.target.value)} aria-label="Initial skill"><option value="">Choose a skill</option>{skills.map(skill => <option value={skill.id} key={skill.id}>{skill.name}</option>)}</select><input type="number" min="1" max="100" value={proficiency} onChange={event => setProficiency(event.target.value)} aria-label="Initial skill proficiency" /><button type="button" className="secondary" onClick={addSkill}>Add skill</button></div>
          {selectedSkills.length > 0 && <div className="registration-skill-list">{selectedSkills.map(skill => <span key={skill.id}>{skill.name} · {skill.proficiency}%<button type="button" aria-label={`Remove ${skill.name}`} onClick={() => setSelectedSkills(current => current.filter(item => item.id !== skill.id))}>×</button></span>)}</div>}
        </div>
        {formError && <p className="registration-error">{formError}</p>}
        <div className="registration-actions"><button type="button" className="secondary" onClick={close}>Cancel</button><button className="primary" disabled={saving}>{saving ? 'Creating profile…' : 'Create profile & find jobs'}</button></div>
      </form>
    </section>
  </div>;
}
