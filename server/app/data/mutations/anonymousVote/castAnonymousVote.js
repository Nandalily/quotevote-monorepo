import { logger } from '../../../utils/logger';
import AnonymousVoteModel from '../../models/AnonymousVoteModel';
import mongoose from 'mongoose';
import crypto from 'crypto';

export const castAnonymousVote = () => {
  return async (_, args, context) => {
    logger.info('Function: cast anonymous vote');
    const { targetId, targetType, value, sessionId } = args;

    try {
      // Rate limit: max 10 anonymous votes per session per hour
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const recentCount = await AnonymousVoteModel.countDocuments({
        sessionId,
        created: { $gte: oneHourAgo },
      });

      if (recentCount >= 10) {
        return { success: false, message: 'Rate limit exceeded', newTotal: null };
      }

      // Hash the IP for dedup without storing raw IP
      const ip = context.req?.ip || '';
      const ipHash = crypto.createHash('sha256').update(ip).digest('hex');

      await new AnonymousVoteModel({
        targetId,
        targetType,
        value,
        sessionId,
        ipHash,
        created: new Date(),
      }).save();

      const result = await AnonymousVoteModel.aggregate([
        { $match: { targetId: new mongoose.Types.ObjectId(targetId), targetType } },
        { $group: { _id: null, total: { $sum: '$value' } } },
      ]);

      return {
        success: true,
        message: 'Vote cast successfully',
        newTotal: result[0]?.total || 0,
      };
    } catch (err) {
      if (err.code === 11000) {
        return { success: false, message: 'Already voted', newTotal: null };
      }
      throw new Error(err);
    }
  };
};