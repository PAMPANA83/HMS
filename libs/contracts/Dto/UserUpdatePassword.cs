using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HSMS.contracts.Dto
{
    public class UserUpdatePassword
    {
        public string? email { get; set; }
        public string? NewPassword { get; set; }
    }
}
