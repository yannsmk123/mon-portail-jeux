export const fieldRevision = {
    value: 0,
    bump() {
        fieldRevision.value += 1;
    },
};
