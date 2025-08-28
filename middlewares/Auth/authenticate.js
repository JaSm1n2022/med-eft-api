/* eslint-disable camelcase */
/* eslint-disable no-underscore-dangle, no-console */
const jwt = require("jsonwebtoken");
const { AuthenticationError } = require("../../modules/exceptions");

const { UserHandler } = require("../../data/handlers");

class GlobalAuthClass {
  static async passport(ctx) {
    const token = await GlobalAuthClass.getToken(ctx.request.headers);
    if (!token) throw new AuthenticationError({ message: "Can't get Token" });
    const verified = jwt.verify(
      token,
      process.env.JWT_STRATEGY_SECRET || "sup3rcalifragilisticexpialidoc!ou$"
    );
    if (!verified) throw new AuthenticationError({ message: "Invalid Token" });

    const user = await UserHandler.findUserById(verified._id);

    if (!user || (user && user.data && !user.data._id))
      throw new AuthenticationError({ message: errorDetails.UNAUTHORIZED });

    if (user && user.data && user.data._id) {
      const { name, roles, _id, company } = verified;
      return {
        name,
        roles,
        _id,
        company,
      };
    }
    throw new AuthenticationError({ message: errorDetails.UNAUTHORIZED });
  }

  static async authenticate(ctx) {
    const token = await GlobalAuthClass.getToken(ctx.request.headers);
    if (!token) throw new AuthenticationError({ message: "Can't get Token" });
    const verified = jwt.verify(
      token,
      process.env.JWT_STRATEGY_SECRET || "sup3rcalifragilisticexpialidoc!ou$"
    );
    if (!verified) throw new AuthenticationError({ message: "Invalid Token" });

    const user = await UserHandler.findUserById(verified._id);

    if (!user || (user && user.data && !user.data._id))
      throw new AuthenticationError({ message: errorDetails.UNAUTHORIZED });

    if (user && user.data && user.data._id) {
      const { name, roles, _id } = verified;
      return { name, roles, _id };
    }
    throw new AuthenticationError({ message: errorDetails.UNAUTHORIZED });
  }

  /**
   * implements role based authorization
   * roles param can be  null or empty array, this means that all roles are permmited
   * roles can have value or values, this means that only value or values are permitted
   * @param {Array | Null} roles - array of permitted roles
   * @returns {Function} - koa middleware
   */
  static asRole(roles) {
    return async (ctx, next) => {
      await GlobalAuthClass.authenticate(ctx);
      console.log("[roles]", JSON.stringify(roles));
      /* In future
      const user = await User.findOne({
        where: { id: _id },
        attributes: [
          'id',
          'email',
          'phone',
          'avatar',
          'lastName',
          'firstName'
        ],
        include: [
          {
            required: true,
            model: UserRole,
            as: USER_ROLE.ALIAS.SINGULAR,
            attributes: ['id', 'name'],
            plain: false
          },
          {
            model: PropertyRating,
            as: PROPERTY_RATING.ALIAS.SINGULAR,
            required: false,
            // TODO also need to add rating date
            where: { reviewerId: _id }
          },
          {
            model: Tenant,
            as: TENANT.ALIAS.SINGULAR,
            plain: true
          },
          {
            model: LandLord,
            as: LANDLORD.ALIAS.SINGULAR,
            plain: true
          }
        ]
      });

      if (!_isEmpty(roles) && !_includes(roles, user.role.id)) throw new AccessDeniedError({ message: 'Permission denied' });

      ctx.state = { ...ctx.state, user };
      */
      await next();
    };
  }

  /*
  static async asResetToken(ctx, next) {
    const { resetToken } = ctx.request.body;
    const user = await User.findOne({
      include: {
        model: ResetToken,
        as: RESETTOKEN.ALIAS.SINGULAR,
        where: {
          resetToken
        },
        raw: true
      }
    });

    if (!user) throw new AuthenticationError({ message: 'Incorrect ResetToken' });
    ctx.state.user = user;
    await next();
  }
*/
  static async getToken(headers) {
    if (!headers || !headers.authorization) {
      return null;
    }

    const parted = headers.authorization.split(" ");
    if (parted[0] === "Bearer") {
      return parted[2];
    }
    return null;
  }
}

module.exports = GlobalAuthClass;
