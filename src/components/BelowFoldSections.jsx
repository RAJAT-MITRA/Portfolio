import { CircuitDivider } from './CircuitBackground';
import Projects from './Projects';
import SkillsMatrix from './SkillsMatrix';
import Timeline from './Timeline';
import CertificatesSection from './CertificatesSection';
import PictureDeck from './PictureDeck';
import Contact from './Contact';

const BelowFoldSections = ({ onModalChange, onScrollTop }) => (
  <>
    <Projects onModalChange={onModalChange} />
    <CircuitDivider index="02" label="SYSTEM_BUS // MATRIX_LINK" />
    <SkillsMatrix />
    <CircuitDivider index="03" label="CHRONOLOGY_BUS // MILESTONES" flip />
    <Timeline />
    <CircuitDivider index="04" label="CREDENTIAL_BUS // CERTIFICATES" />
    <CertificatesSection onModalChange={onModalChange} />
    <CircuitDivider index="05" label="FIELD_BUS // MEMORIES_DECK" flip />
    <PictureDeck onModalChange={onModalChange} />
    <CircuitDivider index="06" label="UPLINK_BUS // CONTACT" />
    <Contact onScrollTop={onScrollTop} />
  </>
);

export default BelowFoldSections;
