import AnonymousVoteModel from '../../models/AnonymousVoteModel';
import mongoose from 'mongoose';

export const anonymousVoteCount = () => {
  return async (_, args) => {
    const { targetId, targetType } = args;

    const result = await AnonymousVoteModel.aggregate([
      { $match: { targetId: new mongoose.Types.ObjectId(targetId), targetType } },
      { $group: { _id: null, total: { $sum: '$value' } } },
    ]);

    return result[0]?.total || 0;
  };
};