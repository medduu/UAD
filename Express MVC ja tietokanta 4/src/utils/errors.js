const dbErrors = {
  ER_DUP_ENTRY: [409, 'Already exists'],
  ER_NO_REFERENCED_ROW_2: [400, 'Referenced user or media item does not exist'],
};

const sendDbError = (res, result) => {
  const [status, message] = dbErrors[result.code] ?? [500, result.error];
  return res.status(status).json({error: message});
};

export {sendDbError};