export function getUnsuspendedAttackReader(reader) {
    const unsuspendedAttackReader = Object.create(reader);
    unsuspendedAttackReader.canAttackUnsuspended = () => true;
    unsuspendedAttackReader.canAttackUnsuspendedTarget = () => true;
    unsuspendedAttackReader.canAttackUnsuspendedRequiresNoDigivolution = () => false;
    return unsuspendedAttackReader;
}
