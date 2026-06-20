export var Role;
(function (Role) {
    Role["MANAGER"] = "manager";
    Role["COMMERCIAL"] = "commercial";
    Role["SAV"] = "sav";
    Role["DIRECTION"] = "direction";
})(Role || (Role = {}));
export const ROLE_LABELS = {
    [Role.MANAGER]: 'Manager',
    [Role.COMMERCIAL]: 'Commercial',
    [Role.SAV]: 'SAV',
    [Role.DIRECTION]: 'Direction',
};
export const ROLE_ICONS = {
    [Role.MANAGER]: '👔',
    [Role.COMMERCIAL]: '💼',
    [Role.SAV]: '🔧',
    [Role.DIRECTION]: '🏢',
};
