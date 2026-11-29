using HSMS.contracts.Dto;
using HSMS.shared.Helpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HSMS.Application.IServices
{
    public interface IAccountService
    {
        Task<Result<UserLoginDto>> GetUserbyEmail(string email, string password);

        Task<Result<string>> updateuserPassword(string email, string password);
    }
}
